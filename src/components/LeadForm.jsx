import { useState } from 'react';
import { X, Check, Loader2 } from 'lucide-react';

const courses = [
  'Full Stack MERN Development',
  'Data Science & Machine Learning',
  'Generative AI & LLMs',
  'AWS Solutions Architect',
  'Cybersecurity & Ethical Hacking',
  'DevOps Engineering',
  'UI/UX Design Pro',
  'Product Management',
  "I'm not sure yet",
];

// Persist leads in localStorage
function saveLead(lead) {
  const existing = JSON.parse(localStorage.getItem('instructo_leads') || '[]');
  existing.push({ ...lead, id: Date.now(), date: new Date().toISOString() });
  localStorage.setItem('instructo_leads', JSON.stringify(existing));
}

export default function LeadForm({ isOpen, onClose, source = 'General', defaultCourse = '' }) {
  const [form, setForm] = useState({ name: '', phone: '', email: '', course: defaultCourse });
  const [status, setStatus] = useState('idle'); // idle | loading | success

  if (!isOpen) return null;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('loading');
    setTimeout(() => {
      saveLead({ ...form, source });
      setStatus('success');
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative w-full max-w-md bg-[#111] border border-white/12 rounded-2xl shadow-2xl overflow-hidden">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 text-gray-500 hover:text-white transition-colors z-10"
        >
          <X className="w-4 h-4" />
        </button>

        {status === 'success' ? (
          <div className="px-8 py-12 text-center">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-5">
              <Check className="w-8 h-8 text-black" strokeWidth={3} />
            </div>
            <h3 className="text-white font-extrabold text-xl mb-2">You're in!</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Thanks for reaching out. Our team will call you within <span className="text-white font-semibold">24 hours</span> to guide you.
            </p>
            <button onClick={onClose} className="btn-primary mx-auto">Done</button>
          </div>
        ) : (
          <>
            {/* Top colored bar */}
            <div className="bg-white px-6 py-5">
              <p className="text-black font-black text-lg leading-snug">
                {source === 'Webinar' ? 'Reserve Your Free Seat' : source === 'Apply' ? 'Apply in 2 Minutes' : 'Get a Free Callback'}
              </p>
              <p className="text-black/60 text-sm mt-1">
                {source === 'Webinar' ? 'Live sessions every weekend — grab your spot.' : 'Our counsellors typically respond within 1 business day.'}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="px-6 py-6 space-y-4">
              <div>
                <label className="block text-gray-400 text-xs font-semibold mb-1.5 uppercase tracking-wider">Full Name *</label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="e.g. Rahul Sharma"
                  className="w-full bg-[#1a1a1a] border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-white/30 transition-colors"
                />
              </div>
              <div>
                <label className="block text-gray-400 text-xs font-semibold mb-1.5 uppercase tracking-wider">Phone Number *</label>
                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  required
                  type="tel"
                  placeholder="+91 98765 43210"
                  className="w-full bg-[#1a1a1a] border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-white/30 transition-colors"
                />
              </div>
              <div>
                <label className="block text-gray-400 text-xs font-semibold mb-1.5 uppercase tracking-wider">Email *</label>
                <input
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  type="email"
                  placeholder="you@gmail.com"
                  className="w-full bg-[#1a1a1a] border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-white/30 transition-colors"
                />
              </div>
              {source !== 'Webinar' && (
                <div>
                  <label className="block text-gray-400 text-xs font-semibold mb-1.5 uppercase tracking-wider">Course Interest</label>
                  <select
                    name="course"
                    value={form.course}
                    onChange={handleChange}
                    className="w-full bg-[#1a1a1a] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-white/30 transition-colors appearance-none"
                  >
                    <option value="">Select a program</option>
                    {courses.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full btn-primary justify-center mt-2"
              >
                {status === 'loading' ? (
                  <><Loader2 className="w-4 h-4 animate-spin" /> Submitting...</>
                ) : source === 'Webinar' ? 'Reserve My Seat →' : 'Get a Callback →'}
              </button>

              <p className="text-gray-600 text-[11px] text-center">No spam. No pressure. We'll just help you figure out your next step.</p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
