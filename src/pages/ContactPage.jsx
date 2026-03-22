import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle, Mail, Phone, MapPin, Clock } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const courseOptions = [
  'Full Stack MERN Development',
  'Data Science & Machine Learning',
  'Generative AI & LLMs',
  'AWS Solutions Architect',
  'Cybersecurity & Ethical Hacking',
  'DevOps Engineering',
  'Software Engineering Bootcamp',
  'UI/UX Design Pro',
  'Product Management',
  "I'm not sure yet",
];

const sourceOptions = [
  { value: 'apply', label: 'Apply for a Course' },
  { value: 'webinar', label: 'Register for Webinar' },
  { value: 'contact', label: 'General Enquiry' },
  { value: 'mentor', label: 'Talk to a Mentor' },
  { value: 'brochure', label: 'Download Brochure' },
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', course: '', source: 'apply', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.phone.trim() || !/^\+?[0-9\s\-]{7,15}$/.test(form.phone)) e.phone = 'Enter a valid phone number';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    // Save lead to localStorage (admin panel will read this)
    const leads = JSON.parse(localStorage.getItem('instructo_leads') || '[]');
    leads.push({ ...form, id: Date.now(), date: new Date().toISOString() });
    localStorage.setItem('instructo_leads', JSON.stringify(leads));

    setSubmitted(true);
    setErrors({});
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] text-white flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center px-4">
          <div className="text-center max-w-md">
            <div className="w-20 h-20 bg-green-500/10 border border-green-500/30 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-green-400" />
            </div>
            <h2 className="text-3xl font-extrabold text-white mb-3">You're in!</h2>
            <p className="text-gray-400 text-base mb-2">
              Thanks, <span className="text-white font-semibold">{form.name}</span>. We've received your enquiry.
            </p>
            <p className="text-gray-500 text-sm mb-8">
              Our team will reach out on <span className="text-white">{form.phone}</span> within 24 hours. Check your email <span className="text-white">{form.email}</span> for a confirmation.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/" className="btn-primary">Back to Home →</Link>
              <Link to="/alumni" className="btn-outline">See Alumni Stories</Link>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Header />

      <section className="pt-28 pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-white text-sm mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>

          <div className="grid lg:grid-cols-5 gap-12">
            {/* Left: Info */}
            <div className="lg:col-span-2">
              <div className="section-tag">Get in Touch</div>
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
                Let's talk about<br /><span className="gradient-text">your future.</span>
              </h1>
              <p className="text-gray-400 text-base leading-relaxed mb-10">
                Whether you're ready to apply or just exploring — we're here to help you figure out the right path.
              </p>

              <div className="space-y-5">
                {[
                  { icon: <Phone className="w-4 h-4" />, label: 'Call us', value: '+91 80000 12345' },
                  { icon: <Mail className="w-4 h-4" />, label: 'Email us', value: 'hello@instructo.in' },
                  { icon: <MapPin className="w-4 h-4" />, label: 'Visit us', value: 'Koramangala, Bangalore — 560034' },
                  { icon: <Clock className="w-4 h-4" />, label: 'Working hours', value: 'Mon–Sat, 9 AM – 7 PM IST' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-9 h-9 bg-white/8 rounded-lg flex items-center justify-center text-gray-400 flex-shrink-0 mt-0.5">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-gray-500 text-xs uppercase tracking-wider">{item.label}</p>
                      <p className="text-white text-sm font-medium mt-0.5">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Trust badges */}
              <div className="mt-10 pt-8 border-t border-white/8 grid grid-cols-3 gap-4 text-center">
                {[
                  { val: '12K+', label: 'Students' },
                  { val: '91%', label: 'Placed' },
                  { val: '25 LPA', label: 'Top Package' },
                ].map((s, i) => (
                  <div key={i}>
                    <p className="text-white font-black text-xl">{s.val}</p>
                    <p className="text-gray-500 text-xs mt-0.5">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Form */}
            <div className="lg:col-span-3">
              <div className="bg-[#111] border border-white/10 rounded-2xl p-8">
                <h2 className="text-xl font-extrabold text-white mb-1">Apply in 2 minutes</h2>
                <p className="text-gray-500 text-sm mb-6">No pressure. No spam. Just a conversation.</p>

                {/* Source tabs */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {sourceOptions.map((s) => (
                    <button
                      key={s.value}
                      type="button"
                      onClick={() => setForm({ ...form, source: s.value })}
                      className={`text-xs px-3 py-1.5 rounded-full border transition-all ${
                        form.source === s.value ? 'bg-white text-black border-white' : 'border-white/15 text-gray-400 hover:border-white/30 hover:text-white'
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-gray-400 text-xs font-medium mb-1.5 block">Full Name *</label>
                      <input
                        type="text"
                        placeholder="Rahul Sharma"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className={`w-full bg-[#0a0a0a] border rounded-xl px-4 py-3 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-white/40 transition-colors ${errors.name ? 'border-red-500/60' : 'border-white/12'}`}
                      />
                      {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                    </div>
                    <div>
                      <label className="text-gray-400 text-xs font-medium mb-1.5 block">Phone Number *</label>
                      <input
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className={`w-full bg-[#0a0a0a] border rounded-xl px-4 py-3 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-white/40 transition-colors ${errors.phone ? 'border-red-500/60' : 'border-white/12'}`}
                      />
                      {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="text-gray-400 text-xs font-medium mb-1.5 block">Email Address *</label>
                    <input
                      type="email"
                      placeholder="rahul@gmail.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className={`w-full bg-[#0a0a0a] border rounded-xl px-4 py-3 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-white/40 transition-colors ${errors.email ? 'border-red-500/60' : 'border-white/12'}`}
                    />
                    {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <label className="text-gray-400 text-xs font-medium mb-1.5 block">Course Interest</label>
                    <select
                      value={form.course}
                      onChange={(e) => setForm({ ...form, course: e.target.value })}
                      className="w-full bg-[#0a0a0a] border border-white/12 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-white/40 transition-colors"
                    >
                      <option value="">Select a course (optional)</option>
                      {courseOptions.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-gray-400 text-xs font-medium mb-1.5 block">Anything you'd like to share? (optional)</label>
                    <textarea
                      rows={3}
                      placeholder="E.g. I'm currently working and want to switch to tech..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full bg-[#0a0a0a] border border-white/12 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-white/40 transition-colors resize-none"
                    />
                  </div>

                  <button type="submit" className="btn-primary w-full justify-center text-sm mt-2">
                    Submit — We'll reach out shortly →
                  </button>
                  <p className="text-gray-600 text-xs text-center">No spam. We'll only contact you about your enquiry.</p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
