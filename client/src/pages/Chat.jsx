import { useState, useEffect, useRef, useCallback } from 'react';
import {
  MessageSquare, Plus, Trash2, Edit3, Send, Bot, User as UserIcon,
  Loader2, PanelLeftClose, PanelLeftOpen, Sparkles, Mountain,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import * as chatApi from '../api/chat';

function groupSessions(sessions) {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const yesterday = new Date(today); yesterday.setDate(today.getDate() - 1);
  const lastWeek  = new Date(today); lastWeek.setDate(today.getDate() - 7);

  const groups = { Today: [], Yesterday: [], 'Last 7 days': [], Older: [] };
  sessions.forEach(s => {
    const d = new Date(s.updatedAt || s.createdAt);
    if (d >= today)       groups.Today.push(s);
    else if (d >= yesterday) groups.Yesterday.push(s);
    else if (d >= lastWeek)  groups['Last 7 days'].push(s);
    else                     groups.Older.push(s);
  });
  return groups;
}

function AssistantMessage({ text }) {
  // Render **bold** markdown
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <p className="text-slate-700 text-sm leading-relaxed whitespace-pre-wrap">
      {parts.map((p, i) =>
        p.startsWith('**') && p.endsWith('**')
          ? <strong key={i} className="font-bold text-slate-800">{p.slice(2, -2)}</strong>
          : p
      )}
    </p>
  );
}

function TypingDots() {
  return (
    <div className="flex gap-1 items-center py-1 px-1">
      {[0, 1, 2].map(i => (
        <span key={i} className="w-2 h-2 bg-sky-400 rounded-full animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
      ))}
    </div>
  );
}

const SUGGESTED = [
  'Plan a 7-day Nepal trip for 2 people with $1500 budget',
  'Best time to visit Annapurna Base Camp',
  'Suggest a Kathmandu–Pokhara–Chitwan itinerary',
  'Family-friendly activities near Pokhara',
];

export default function Chat() {
  const { user } = useAuth();
  const [sessions, setSessions]         = useState([]);
  const [activeId, setActiveId]         = useState(null);
  const [messages, setMessages]         = useState([]);
  const [input, setInput]               = useState('');
  const [sending, setSending]           = useState(false);
  const [loadingMsgs, setLoadingMsgs]   = useState(false);
  const [typing, setTyping]             = useState(false);
  const [sidebarOpen, setSidebarOpen]   = useState(true);
  const [renameId, setRenameId]         = useState(null);
  const [renameVal, setRenameVal]       = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  useEffect(() => { scrollToBottom(); }, [messages, typing]);

  // Load sessions on mount
  useEffect(() => {
    chatApi.getSessions().then(r => setSessions(r.data || [])).catch(() => {});
  }, []);

  const loadMessages = useCallback(async (id) => {
    setLoadingMsgs(true);
    setMessages([]);
    try {
      const r = await chatApi.getMessages(id);
      setMessages(r.data || []);
    } catch {}
    setLoadingMsgs(false);
  }, []);

  const handleSelectSession = (id) => {
    setActiveId(id);
    loadMessages(id);
  };

  const handleNewChat = async () => {
    try {
      const r = await chatApi.createSession({ sessionTitle: 'New Trip Plan' });
      const newSession = r.data;
      setSessions(prev => [newSession, ...prev]);
      setActiveId(newSession._id);
      await loadMessages(newSession._id);
    } catch {}
  };

  const handleDeleteSession = async (id, e) => {
    e.stopPropagation();
    try {
      await chatApi.deleteSession(id);
      setSessions(prev => prev.filter(s => s._id !== id));
      if (activeId === id) { setActiveId(null); setMessages([]); }
    } catch {}
  };

  const startRename = (s, e) => {
    e.stopPropagation();
    setRenameId(s._id);
    setRenameVal(s.sessionTitle);
  };

  const submitRename = async (id) => {
    if (!renameVal.trim()) return setRenameId(null);
    try {
      await chatApi.renameSession(id, renameVal.trim());
      setSessions(prev => prev.map(s => s._id === id ? { ...s, sessionTitle: renameVal.trim() } : s));
    } catch {}
    setRenameId(null);
  };

  const handleSend = async (msg) => {
    const text = (msg || input).trim();
    if (!text || sending) return;

    if (!activeId) {
      // Auto-create a session
      try {
        const r = await chatApi.createSession({ sessionTitle: text.slice(0, 50) });
        const newSession = r.data;
        setSessions(prev => [newSession, ...prev]);
        setActiveId(newSession._id);
        const msgsR = await chatApi.getMessages(newSession._id);
        setMessages(msgsR.data || []);
        // Now send actual message
        await sendToSession(newSession._id, text);
        return;
      } catch { return; }
    }

    await sendToSession(activeId, text);
  };

  const sendToSession = async (id, text) => {
    setSending(true);
    setInput('');

    const tempUser = { _id: `tmp-${Date.now()}`, role: 'user', message: text, createdAt: new Date().toISOString() };
    setMessages(prev => [...prev, tempUser]);
    setTyping(true);

    try {
      const r = await chatApi.sendMessage(id, text);
      setMessages(prev => [
        ...prev.filter(m => m._id !== tempUser._id),
        r.data.userMessage,
        r.data.aiMessage,
      ]);
      // Refresh session list (updated title/time)
      const sessR = await chatApi.getSessions();
      setSessions(sessR.data || []);
    } catch {
      setMessages(prev => prev.filter(m => m._id !== tempUser._id));
    } finally {
      setTyping(false);
      setSending(false);
    }
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); }
  };

  const groups = groupSessions(sessions);

  return (
    <div className="flex h-screen pt-16 bg-slate-50">
      {/* ── Sidebar ── */}
      <aside className={`${sidebarOpen ? 'w-72' : 'w-0'} shrink-0 bg-slate-900 text-white flex flex-col transition-all duration-300 overflow-hidden`}>
        {/* Header */}
        <div className="p-4 border-b border-slate-700/50 shrink-0">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Mountain className="w-5 h-5 text-sky-400" />
              <span className="font-bold text-sm">Trip Planner AI</span>
            </div>
            <button onClick={() => setSidebarOpen(false)} className="text-slate-400 hover:text-white transition-colors">
              <PanelLeftClose className="w-4 h-4" />
            </button>
          </div>
          <button
            onClick={handleNewChat}
            className="w-full flex items-center gap-2 bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white text-sm font-medium py-2.5 px-3 rounded-xl transition-colors"
          >
            <Plus className="w-4 h-4" /> New Chat
          </button>
        </div>

        {/* Session list */}
        <div className="flex-1 overflow-y-auto py-2 no-scrollbar">
          {sessions.length === 0 && (
            <p className="text-slate-500 text-xs text-center mt-10 px-4">No chats yet. Start a new conversation!</p>
          )}
          {Object.entries(groups).map(([group, items]) => items.length > 0 && (
            <div key={group}>
              <p className="text-slate-500 text-[11px] font-semibold uppercase tracking-wider px-4 pt-4 pb-1">{group}</p>
              {items.map(s => (
                <div
                  key={s._id}
                  onClick={() => handleSelectSession(s._id)}
                  className={`group flex items-center gap-2 px-3 py-2.5 mx-2 rounded-xl cursor-pointer transition-colors ${
                    activeId === s._id ? 'bg-slate-700' : 'hover:bg-slate-800'
                  }`}
                >
                  <MessageSquare className="w-4 h-4 text-slate-400 shrink-0" />
                  {renameId === s._id ? (
                    <input
                      autoFocus
                      value={renameVal}
                      onChange={e => setRenameVal(e.target.value)}
                      onBlur={() => submitRename(s._id)}
                      onKeyDown={e => { if (e.key === 'Enter') submitRename(s._id); if (e.key === 'Escape') setRenameId(null); }}
                      onClick={e => e.stopPropagation()}
                      className="flex-1 bg-slate-600 text-white text-xs rounded-lg px-2 py-1 focus:outline-none focus:ring-1 focus:ring-sky-400 min-w-0"
                    />
                  ) : (
                    <span className="flex-1 text-sm text-slate-200 truncate">{s.sessionTitle}</span>
                  )}
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                    <button onClick={(e) => startRename(s, e)} className="p-1 hover:text-white text-slate-400 rounded">
                      <Edit3 className="w-3 h-3" />
                    </button>
                    <button onClick={(e) => handleDeleteSession(s._id, e)} className="p-1 hover:text-red-400 text-slate-400 rounded">
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>

      </aside>

      {/* ── Chat Area ── */}
      <main className="flex-1 flex flex-col min-w-0 bg-white">
        {/* Top bar */}
        <div className="shrink-0 h-14 border-b border-slate-100 flex items-center gap-3 px-4">
          {!sidebarOpen && (
            <button onClick={() => setSidebarOpen(true)} className="text-slate-400 hover:text-slate-700 transition-colors">
              <PanelLeftOpen className="w-5 h-5" />
            </button>
          )}
          <div className="flex items-center gap-2 text-slate-700">
            <Bot className="w-5 h-5 text-sky-500" />
            <span className="font-bold text-sm">
              {activeId ? sessions.find(s => s._id === activeId)?.sessionTitle || 'Trip Planner' : 'Nepal Travel AI'}
            </span>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto">
          {!activeId && (
            // Welcome screen
            <div className="h-full flex flex-col items-center justify-center px-4 text-center max-w-2xl mx-auto">
              <div className="w-16 h-16 bg-linear-to-br from-sky-500 to-indigo-600 rounded-3xl flex items-center justify-center mb-5 shadow-lg">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-extrabold text-slate-800 mb-3">Nepal Travel AI Planner</h2>
              <p className="text-slate-500 mb-8 text-sm leading-relaxed">
                Tell me your budget, duration, and what kind of adventure you're looking for — I'll build your perfect Nepal itinerary.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
                {SUGGESTED.map(s => (
                  <button
                    key={s}
                    onClick={() => handleSend(s)}
                    className="text-left bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-2xl p-4 text-sm text-slate-600 hover:text-slate-800 transition-colors"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeId && (
            <div className="max-w-3xl mx-auto px-4 py-6 space-y-6">
              {loadingMsgs && (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="w-6 h-6 text-sky-400 animate-spin" />
                </div>
              )}

              {messages.map((msg) => (
                <div key={msg._id} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                  {/* Avatar */}
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                    msg.role === 'user'
                      ? 'bg-linear-to-br from-sky-500 to-indigo-600'
                      : 'bg-slate-100 border border-slate-200'
                  }`}>
                    {msg.role === 'user'
                      ? <span className="text-white text-xs font-bold">{user?.name?.charAt(0)}</span>
                      : <Bot className="w-4 h-4 text-slate-600" />
                    }
                  </div>

                  {/* Bubble */}
                  <div className={`max-w-[78%] ${msg.role === 'user' ? 'items-end' : 'items-start'} flex flex-col gap-1`}>
                    <div className={`rounded-2xl px-4 py-3 ${
                      msg.role === 'user'
                        ? 'bg-linear-to-br from-sky-500 to-indigo-600 text-white rounded-tr-sm'
                        : 'bg-slate-50 border border-slate-100 rounded-tl-sm'
                    }`}>
                      {msg.role === 'user'
                        ? <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.message}</p>
                        : <AssistantMessage text={msg.message} />
                      }
                    </div>
                    <p className="text-[11px] text-slate-400 px-1">
                      {new Date(msg.createdAt).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              ))}

              {/* Typing indicator */}
              {typing && (
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0 mt-0.5">
                    <Bot className="w-4 h-4 text-slate-600" />
                  </div>
                  <div className="bg-slate-50 border border-slate-100 rounded-2xl rounded-tl-sm px-4 py-3">
                    <TypingDots />
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* ── Input ── */}
        <div className="shrink-0 px-4 pb-5 pt-3 border-t border-slate-100 bg-white">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-end gap-3 bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 focus-within:border-sky-400 focus-within:ring-2 focus-within:ring-sky-400/20 transition-all shadow-sm">
              <textarea
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKey}
                placeholder="Ask about destinations, itineraries, budget tips…"
                rows={1}
                className="flex-1 bg-transparent resize-none text-slate-800 text-sm placeholder-slate-400 focus:outline-none leading-relaxed max-h-36 overflow-y-auto no-scrollbar"
                style={{ fieldSizing: 'content' }}
              />
              <button
                onClick={() => handleSend()}
                disabled={!input.trim() || sending}
                className="w-9 h-9 bg-linear-to-br from-sky-500 to-indigo-600 rounded-xl flex items-center justify-center text-white disabled:opacity-40 hover:opacity-90 transition-opacity shrink-0"
              >
                {sending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              </button>
            </div>
            <p className="text-[11px] text-slate-400 text-center mt-2">
              AI responses are mock suggestions. Real AI integration coming soon.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
