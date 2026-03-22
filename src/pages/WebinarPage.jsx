import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, Users, Video, CheckCircle } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const WEBINARS_KEY = 'instructo_webinars';

const defaultWebinars = [
  { id: 1, title: 'How to Land Your First Tech Job in 2026', date: '2026-03-28', time: '7:00 PM IST', duration: '90 min', host: 'Rohit Verma', hostRole: 'Senior SWE @ Google', avatar: 'https://i.pravatar.cc/60?img=11', seats: 47, tag: 'Career', description: 'Stop mass-applying and getting ignored. Learn the exact framework our top graduates use to get noticed, shortlisted, and hired.', highlights: ['Building a standout portfolio', 'Cold outreach that actually works', 'Live mock interview walkthrough', 'Q&A with recruiter from Google'], active: true },
  { id: 2, title: 'Full Stack in 2026: What to Learn First', date: '2026-04-02', time: '6:30 PM IST', duration: '60 min', host: 'Meera Patel', hostRole: 'Tech Lead @ Flipkart', avatar: 'https://i.pravatar.cc/60?img=5', seats: 82, tag: 'Technical', description: 'Too many frameworks, too little time. We break down the exact learning path that gets you job-ready in 6 months.', highlights: ['React vs Next.js — what to focus on', 'Backend: Node or Python?', 'Database choices in 2026', 'Live code demo'], active: true },
  { id: 3, title: 'AI & Data Science: Career Roadmap for Beginners', date: '2026-04-07', time: '7:00 PM IST', duration: '75 min', host: 'Dr. Aisha Kapoor', hostRole: 'Data Scientist @ Microsoft', avatar: 'https://i.pravatar.cc/60?img=25', seats: 63, tag: 'Data Science', description: 'Confused about where to start with AI? This session gives you a clear path from zero to your first data role.', highlights: ['Python basics that actually matter', 'ML vs AI vs Deep Learning — explained simply', 'Tools you need to get hired', 'Portfolio project ideas'], active: true },
  { id: 4, title: 'Cracking Interviews at FAANG & Top Startups', date: '2026-04-12', time: '6:00 PM IST', duration: '90 min', host: 'Kiran Joshi', hostRole: 'Ex-Amazon, Career Coach', avatar: 'https://i.pravatar.cc/60?img=33', seats: 34, tag: 'Interviews', description: 'The interview process has changed. Learn what companies actually test, and how to prepare in 30 days.', highlights: ['DSA shortcuts that 80% ignore', 'System design for mid-level roles', 'Behavioral interview framework', 'Salary negotiation tactics'], active: true },
];

function loadWebinars() {
  try {
    const stored = JSON.parse(localStorage.getItem(WEBINARS_KEY) || '[]');
    return stored.length ? stored : defaultWebinars;
  } catch { return defaultWebinars; }
}

const BORDER_COLORS = [
  'border-blue-500/30', 'border-purple-500/30', 'border-green-500/30', 'border-yellow-500/30',
  'border-pink-500/30', 'border-orange-500/30',
];

function RegisterModal({ webinar, onClose }) {
  const [form, setForm] = useState({ name: '', phone: '', email: '' });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Required';
    if (!form.phone.trim()) e.phone = 'Required';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter valid email';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    const leads = JSON.parse(localStorage.getItem('instructo_leads') || '[]');
    leads.push({ ...form, course: webinar.title, source: 'webinar', id: Date.now(), date: new Date().toISOString() });
    localStorage.setItem('instructo_leads', JSON.stringify(leads));
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm px-4" onClick={onClose}>
        <div className="bg-[#111] border border-white/12 rounded-2xl p-8 max-w-md w-full text-center" onClick={e => e.stopPropagation()}>
          <CheckCircle className="w-14 h-14 text-green-400 mx-auto mb-4" />
          <h3 className="text-xl font-extrabold text-white mb-2">You're registered!</h3>
          <p className="text-gray-400 text-sm mb-2">A calendar invite will be sent to <span className="text-white">{form.email}</span>.</p>
          <p className="text-gray-500 text-xs mb-6">Webinar link will be shared 30 mins before the session starts.</p>
          <button onClick={onClose} className="btn-primary mx-auto">Done →</button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm px-4" onClick={onClose}>
      <div className="bg-[#111] border border-white/12 rounded-2xl p-7 max-w-md w-full" onClick={e => e.stopPropagation()}>
        <h3 className="text-lg font-extrabold text-white mb-1">Register for Free</h3>
        <p className="text-gray-500 text-sm mb-5">{webinar.title}</p>
        <form onSubmit={handleSubmit} className="space-y-3">
          {[
            { key: 'name', label: 'Full Name', placeholder: 'Your name', type: 'text' },
            { key: 'phone', label: 'Phone', placeholder: '+91 98765 43210', type: 'tel' },
            { key: 'email', label: 'Email', placeholder: 'you@email.com', type: 'email' },
          ].map(f => (
            <div key={f.key}>
              <label className="text-gray-400 text-xs font-medium mb-1 block">{f.label}</label>
              <input type={f.type} placeholder={f.placeholder} value={form[f.key]}
                onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                className={`w-full bg-[#0a0a0a] border rounded-xl px-4 py-2.5 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-white/40 transition-colors ${errors[f.key] ? 'border-red-500/60' : 'border-white/12'}`} />
              {errors[f.key] && <p className="text-red-400 text-xs mt-0.5">{errors[f.key]}</p>}
            </div>
          ))}
          <button type="submit" className="btn-primary w-full justify-center text-sm mt-1">Reserve My Spot →</button>
          <button type="button" onClick={onClose} className="w-full text-center text-gray-500 text-xs hover:text-gray-300 transition-colors">Cancel</button>
        </form>
      </div>
    </div>
  );
}

export default function WebinarPage() {
  const [webinars, setWebinars] = useState(loadWebinars);
  const [selectedWebinar, setSelectedWebinar] = useState(null);

  useEffect(() => {
    const refresh = () => setWebinars(loadWebinars());
    window.addEventListener('instructo:data', refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener('instructo:data', refresh);
      window.removeEventListener('storage', refresh);
    };
  }, []);

  const active = webinars.filter(w => w.active !== false);

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    try {
      const d = new Date(dateStr);
      if (isNaN(d)) return dateStr;
      return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
    } catch { return dateStr; }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Header />

      {selectedWebinar && <RegisterModal webinar={selectedWebinar} onClose={() => setSelectedWebinar(null)} />}

      {/* Hero */}
      <section className="pt-28 pb-16 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-white text-sm mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
          <div className="section-tag">Live Events</div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
            Free Webinars &<br /><span className="gradient-text">Live Sessions</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl">
            Learn from people who've actually been there. Every session is free, practical, and packed with things you can use the same day.
          </p>
        </div>
      </section>

      {/* Upcoming webinars */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold text-white mb-8">Upcoming Sessions</h2>
          {active.length === 0 ? (
            <div className="text-center py-16 bg-[#111] border border-white/8 rounded-2xl">
              <p className="text-gray-500">No upcoming webinars at this time. Check back soon!</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {active.map((w, idx) => (
                <div key={w.id} className={`bg-[#111] border ${BORDER_COLORS[idx % BORDER_COLORS.length]} rounded-2xl p-6 flex flex-col gap-5 hover:border-opacity-60 transition-all`}>
                  <div className="flex items-start justify-between">
                    <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/5 text-gray-400 border border-white/10">
                      {w.tag}
                    </span>
                    {w.seats > 0 && (
                      <div className="flex items-center gap-1.5 text-red-400 text-xs font-semibold">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
                        {w.seats} seats left
                      </div>
                    )}
                  </div>

                  <div>
                    <h3 className="text-white font-extrabold text-lg leading-snug mb-2">{w.title}</h3>
                    {w.description && <p className="text-gray-400 text-sm leading-relaxed">{w.description}</p>}
                  </div>

                  {(w.highlights || []).length > 0 && (
                    <ul className="space-y-1.5">
                      {(w.highlights || []).map((h, i) => (
                        <li key={i} className="flex items-center gap-2 text-gray-400 text-xs">
                          <span className="w-1 h-1 rounded-full bg-white/40 flex-shrink-0" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="flex flex-wrap gap-4 text-xs text-gray-500 pt-3 border-t border-white/5">
                    <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" />{formatDate(w.date)}</span>
                    <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" />{w.time}{w.duration ? ` · ${w.duration}` : ''}</span>
                    <span className="flex items-center gap-1.5"><Video className="w-3.5 h-3.5" />Live on Zoom</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      {w.avatar && <img src={w.avatar} alt={w.host} className="w-8 h-8 rounded-full border border-white/10" />}
                      <div>
                        <p className="text-white text-xs font-bold">{w.host}</p>
                        {w.hostRole && <p className="text-gray-500 text-[10px]">{w.hostRole}</p>}
                      </div>
                    </div>
                    <button onClick={() => setSelectedWebinar(w)} className="btn-primary text-xs px-4 py-2">
                      Register Free →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <div className="bg-[#050505] border-t border-white/5 py-16">
        <div className="max-w-2xl mx-auto text-center px-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">Ready to start for real?</h2>
          <p className="text-gray-400 text-sm mb-6">Webinars are great. But structured learning with mentors is where careers are built.</p>
          <Link to="/contact" className="btn-primary mx-auto">Apply in 2 Minutes →</Link>
        </div>
      </div>

      <Footer />
    </div>
  );
}
