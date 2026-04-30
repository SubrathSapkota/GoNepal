import { Link } from 'react-router-dom';
import { Mountain, MapPin, Sparkles, Users, Code2, Heart, Mail, Globe, ArrowRight } from 'lucide-react';

const TEAM = [
  { name: 'GoNepal', role: 'Team & Developers', avatar: 'SS', color: 'bg-sky-500' },
  { name: 'Nepal Tourism Board', role: 'Data & Destination Partner', avatar: 'NTB', color: 'bg-emerald-500' },
  { name: 'AI Planner Engine', role: 'Trip Intelligence', avatar: 'AI', color: 'bg-violet-500' },
];

const VALUES = [
  { icon: Mountain, title: 'Authenticity', desc: 'Every itinerary reflects the real Nepal — from high Himalayan passes to lowland jungles.', color: 'text-sky-500 bg-sky-50' },
  { icon: Sparkles, title: 'AI-Powered', desc: 'Our AI assistant crafts personalized trip plans based on your budget, duration, and travel style.', color: 'text-violet-500 bg-violet-50' },
  { icon: Heart, title: 'Responsible Travel', desc: 'We promote eco-friendly trekking, local guides, and community-first tourism practices.', color: 'text-rose-500 bg-rose-50' },
  { icon: Users, title: 'Community', desc: 'Built by travellers for travellers — join a community that loves Nepal as much as we do.', color: 'text-amber-500 bg-amber-50' },
];

const STACK = [
  { label: 'React 19 + Vite', category: 'Frontend' },
  { label: 'Tailwind CSS v4', category: 'Styling' },
  { label: 'Node.js + Express', category: 'Backend' },
  { label: 'MongoDB + Mongoose', category: 'Database' },
  { label: 'JWT Auth', category: 'Security' },
  { label: 'AI Chat Engine', category: 'AI Layer' },
];

function StatCard({ num, label }) {
  return (
    <div className="text-center">
      <p className="text-4xl font-black text-white">{num}</p>
      <p className="text-sky-200 text-sm mt-1">{label}</p>
    </div>
  );
}

export default function About() {
  return (
    <div className="min-h-screen bg-white pt-16">
      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-linear-to-br from-slate-900 via-slate-800 to-sky-950 text-white py-28 px-4">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-sky-400 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-violet-400 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-sky-300 text-sm font-semibold px-4 py-2 rounded-full mb-6">
            <MapPin className="w-4 h-4" /> Built for Nepal
          </div>
          <h1 className="text-5xl sm:text-6xl font-black leading-tight mb-6">
            Your AI travel companion<br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-sky-400 to-indigo-400">
              for the Himalayas
            </span>
          </h1>
          <p className="text-slate-300 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed">
            Travellers is a Nepal-focused travel planning app that combines curated destinations, 
            local knowledge, and AI-powered itinerary building to help you plan the perfect Himalayan adventure.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-10">
            <Link to="/explore" className="bg-linear-to-r from-sky-500 to-indigo-600 text-white font-bold px-8 py-3.5 rounded-2xl hover:opacity-90 transition-opacity flex items-center gap-2">
              Start Exploring <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/chat" className="bg-white/10 border border-white/20 text-white font-semibold px-8 py-3.5 rounded-2xl hover:bg-white/20 transition-colors">
              Try AI Planner
            </Link>
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="bg-linear-to-r from-sky-500 to-indigo-600 py-14 px-4">
        <div className="max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-8">
          <StatCard num="50+" label="Destinations" />
          <StatCard num="200+" label="Places & Activities" />
          <StatCard num="15+" label="Tour Packages" />
          <StatCard num="24/7" label="AI Assistance" />
        </div>
      </section>

      {/* ── Our Values ── */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-800">What we believe in</h2>
            <p className="text-slate-500 mt-3 max-w-xl mx-auto">Every feature we build reflects these core values.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map(v => (
              <div key={v.title} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 hover:-translate-y-1 transition-transform duration-300">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 ${v.color}`}>
                  <v.icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-slate-800 mb-2">{v.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Mission ── */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-800 leading-tight mb-6">
              Making Nepal accessible to every traveller
            </h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              Nepal is one of the world's most breathtaking destinations — yet planning a trip here can feel 
              overwhelming. With eight of the world's ten highest peaks, UNESCO World Heritage Sites, and a 
              unique cultural tapestry, knowing where to start is the hardest part.
            </p>
            <p className="text-slate-600 leading-relaxed mb-6">
              Travellers bridges that gap. We curate accurate, up-to-date information about destinations, 
              places, activities, accommodation, and restaurants — then layer AI intelligence on top to help 
              you build your perfect itinerary in minutes, not hours.
            </p>
            <div className="flex flex-wrap gap-3">
              {['Kathmandu Valley', 'Pokhara', 'Annapurna', 'Chitwan', 'Everest Region', 'Mustang'].map(d => (
                <span key={d} className="bg-sky-50 text-sky-700 border border-sky-100 text-sm font-medium px-3 py-1.5 rounded-full flex items-center gap-1">
                  <MapPin className="w-3 h-3" /> {d}
                </span>
              ))}
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&q=80"
              alt="Nepal mountains"
              className="rounded-3xl shadow-2xl w-full object-cover h-80"
            />
            <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-lg p-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-linear-to-br from-sky-500 to-indigo-600 rounded-xl flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-bold text-slate-800 text-sm">AI Trip Planner</p>
                <p className="text-slate-400 text-xs">Personalized for you</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Team ── */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-slate-800">Behind Travellers</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {TEAM.map(t => (
              <div key={t.name} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8 text-center hover:-translate-y-1 transition-transform duration-300">
                <div className={`w-16 h-16 ${t.color} rounded-2xl flex items-center justify-center text-white font-black text-lg mx-auto mb-4`}>
                  {t.avatar}
                </div>
                <h3 className="font-bold text-slate-800">{t.name}</h3>
                <p className="text-slate-500 text-sm mt-1">{t.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Tech Stack ── */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-slate-800 flex items-center justify-center gap-3">
              <Code2 className="w-8 h-8 text-sky-500" /> Built with
            </h2>
            <p className="text-slate-500 mt-2">A modern MERN stack with AI capabilities</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {STACK.map(s => (
              <div key={s.label} className="bg-slate-50 border border-slate-100 rounded-2xl p-5">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">{s.category}</p>
                <p className="font-bold text-slate-800">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact / CTA ── */}
      <section className="py-20 px-4 bg-linear-to-br from-slate-900 to-sky-950 text-white">
        <div className="max-w-2xl mx-auto text-center">
          <Globe className="w-12 h-12 text-sky-400 mx-auto mb-6" />
          <h2 className="text-3xl font-extrabold mb-4">Start your Nepal journey today</h2>
          <p className="text-slate-300 mb-8">
            Whether you're a first-time trekker or a seasoned Himalayan explorer, we'll help you plan it perfectly.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/register" className="bg-linear-to-r from-sky-500 to-indigo-600 text-white font-bold px-8 py-3.5 rounded-2xl hover:opacity-90 transition-opacity">
              Get Started Free
            </Link>
            <a href="mailto:hello@travellers.app" className="bg-white/10 border border-white/20 text-white font-semibold px-8 py-3.5 rounded-2xl hover:bg-white/20 transition-colors flex items-center gap-2">
              <Mail className="w-4 h-4" /> Contact Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
