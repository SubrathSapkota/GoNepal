import AIChatSession from '../models/AIChatSession.js';
import AIChatMessage from '../models/AIChatMessage.js';

const AI_RESPONSES = [
  "Based on your preferences, I'd suggest starting with **Kathmandu** (3 days) for the cultural immersion — Pashupatinath, Boudhanath, and Swayambhunath. Then head to **Pokhara** (4 days) for paragliding and Phewa Lake views.",
  "Great choice! For a **10-day itinerary** with a moderate budget, I recommend: Kathmandu → Pokhara → Annapurna Base Camp trek (7 days) → Chitwan National Park safari (2 days). Want me to detail each day?",
  "The **best time** to visit Nepal is October–November (post-monsoon, crystal clear skies) or March–April (spring, rhododendrons blooming). Both are perfect for trekking.",
  "For your **$1500 budget** over 10 days, plan roughly: Accommodation NPR 3000/night, Food NPR 1500/day, Activities NPR 5000 total. This fits comfortably with mid-range hotels in Thamel and Lakeside.",
  "I suggest the **Annapurna Circuit** for a hard challenge, **Poon Hill** for a beginner-friendly 3-day trek, or **Annapurna Base Camp** for the sweet spot of moderate difficulty with spectacular rewards.",
  "**Chitwan National Park** is a must for wildlife lovers! Book a jeep safari early morning for rhino and tiger sightings. Stay at a jungle lodge in Sauraha for the full experience.",
];

let aiIdx = 0;
const mockAI = () => AI_RESPONSES[aiIdx++ % AI_RESPONSES.length];

// GET /api/chat/sessions
export const getSessions = async (req, res, next) => {
  try {
    const sessions = await AIChatSession.find({ userId: req.user._id })
      .sort({ updatedAt: -1 })
      .select('sessionTitle status initialDays initialBudget selectedDestination createdAt updatedAt');
    res.json({ success: true, data: sessions });
  } catch (err) { next(err); }
};

// POST /api/chat/sessions
export const createSession = async (req, res, next) => {
  try {
    const { sessionTitle, initialBudget, initialDays, selectedDestination } = req.body;
    const session = await AIChatSession.create({
      userId: req.user._id,
      sessionTitle: sessionTitle || 'New Trip Plan',
      initialBudget: initialBudget || 0,
      initialDays: initialDays || 7,
      selectedDestination: selectedDestination || '',
      status: 'active',
    });

    await AIChatMessage.create({
      sessionId: session._id,
      role: 'assistant',
      message: `Hi ${req.user.name?.split(' ')[0] || 'there'}! 👋 I'm your Nepal travel AI. Tell me your budget, how many days you have, and what kind of experience you're looking for — I'll craft the perfect itinerary!`,
    });

    res.status(201).json({ success: true, data: session });
  } catch (err) { next(err); }
};

// DELETE /api/chat/sessions/:id
export const deleteSession = async (req, res, next) => {
  try {
    const session = await AIChatSession.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    if (!session) return res.status(404).json({ success: false, message: 'Session not found' });
    await AIChatMessage.deleteMany({ sessionId: req.params.id });
    res.json({ success: true, message: 'Session deleted' });
  } catch (err) { next(err); }
};

// GET /api/chat/sessions/:id/messages
export const getMessages = async (req, res, next) => {
  try {
    const session = await AIChatSession.findOne({ _id: req.params.id, userId: req.user._id });
    if (!session) return res.status(404).json({ success: false, message: 'Session not found' });

    const messages = await AIChatMessage.find({ sessionId: req.params.id }).sort({ createdAt: 1 });
    res.json({ success: true, data: messages, session });
  } catch (err) { next(err); }
};

// POST /api/chat/sessions/:id/messages
export const sendMessage = async (req, res, next) => {
  try {
    const { message } = req.body;
    if (!message?.trim()) return res.status(400).json({ success: false, message: 'Message is required' });

    const session = await AIChatSession.findOne({ _id: req.params.id, userId: req.user._id });
    if (!session) return res.status(404).json({ success: false, message: 'Session not found' });

    const userMsg = await AIChatMessage.create({ sessionId: session._id, role: 'user', message: message.trim() });

    // Mock AI response (replace with real AI integration later)
    const aiText = mockAI();
    const aiMsg = await AIChatMessage.create({
      sessionId: session._id,
      role: 'assistant',
      message: aiText,
    });

    // Update session title from first user message
    if (!session.sessionTitle || session.sessionTitle === 'New Trip Plan') {
      session.sessionTitle = message.slice(0, 50) + (message.length > 50 ? '…' : '');
    }
    session.updatedAt = new Date();
    await session.save();

    res.json({ success: true, data: { userMessage: userMsg, aiMessage: aiMsg } });
  } catch (err) { next(err); }
};

// PATCH /api/chat/sessions/:id/title
export const renameSession = async (req, res, next) => {
  try {
    const session = await AIChatSession.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      { sessionTitle: req.body.sessionTitle },
      { new: true }
    );
    if (!session) return res.status(404).json({ success: false, message: 'Session not found' });
    res.json({ success: true, data: session });
  } catch (err) { next(err); }
};
