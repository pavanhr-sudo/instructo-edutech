import { useState, useEffect } from 'react';
import { ArrowLeft, Star, TrendingUp, ArrowRight, Quote, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const TESTIMONIALS_KEY = 'instructo_testimonials';

const defaultTestimonials = [
  { id: 1, name: 'Rahul Sharma', role: 'Software Engineer @ Google', avatar: 'https://i.pravatar.cc/80?img=11', rating: 5, quote: "Instructo completely changed my trajectory. I was stuck in a non-tech role for 3 years. Within 6 months of their Full Stack program, I landed at Google with a 24 LPA package.", text: "Instructo completely changed my trajectory. I was stuck in a non-tech role for 3 years. Within 6 months of their Full Stack program, I landed at Google with a 24 LPA package.", course: 'Full Stack Development', package: '24 LPA', active: true },
  { id: 2, name: 'Priya Nair', role: 'Data Scientist @ Microsoft', avatar: 'https://i.pravatar.cc/80?img=5', rating: 5, quote: "The Data Science bootcamp was incredibly hands-on. Real datasets, real projects, and a mentor who had actually worked at a top MNC. I got 3 offers in the first week of placement drives.", text: "The Data Science bootcamp was incredibly hands-on. Real datasets, real projects, and a mentor who had actually worked at a top MNC. I got 3 offers in the first week of placement drives.", course: 'Data Science & AI', package: '22 LPA', active: true },
  { id: 3, name: 'Arjun Mehta', role: 'DevOps Engineer @ Amazon', avatar: 'https://i.pravatar.cc/80?img=17', rating: 5, quote: "The Cloud & DevOps track is absolutely world-class. I went from zero AWS knowledge to getting AWS certified and landing a role at Amazon in 5 months.", text: "The Cloud & DevOps track is absolutely world-class. I went from zero AWS knowledge to getting AWS certified and landing a role at Amazon in 5 months.", course: 'Cloud & DevOps', package: '20 LPA', active: true },
  { id: 4, name: 'Sneha Reddy', role: 'Frontend Engineer @ Razorpay', avatar: 'https://i.pravatar.cc/80?img=9', rating: 5, quote: "I had tried two other platforms before Instructo. Nothing compared. The live doubt sessions at 11pm when I was stuck, the weekend workshops, the resume help — they went above and beyond.", text: "I had tried two other platforms before Instructo. Nothing compared. The live doubt sessions at 11pm when I was stuck, the weekend workshops, the resume help — they went above and beyond.", course: 'Frontend Engineering', package: '18 LPA', active: true },
  { id: 5, name: 'Karthik Iyer', role: 'ML Engineer @ Flipkart', avatar: 'https://i.pravatar.cc/80?img=22', rating: 5, quote: "The GenAI module was incredible — built a full RAG pipeline product that impressed every interviewer. Instructo's curriculum is literally from the future.", text: "The GenAI module was incredible — built a full RAG pipeline product that impressed every interviewer. Instructo's curriculum is literally from the future.", course: 'Machine Learning', package: '25 LPA', active: true },
  { id: 6, name: 'Anjali Gupta', role: 'Security Analyst @ Wipro Digital', avatar: 'https://i.pravatar.cc/80?img=25', rating: 5, quote: "Cybersecurity is a niche field and Instructo's program had the depth I needed. CEH-aligned content, real penetration testing labs, and a mentor who was an actual ethical hacker.", text: "Cybersecurity is a niche field and Instructo's program had the depth I needed. CEH-aligned content, real penetration testing labs, and a mentor who was an actual ethical hacker.", course: 'Cybersecurity', package: '16 LPA', active: true },
];

function loadTestimonials() {
  try {
    const stored = JSON.parse(localStorage.getItem(TESTIMONIALS_KEY) || '[]');
    return stored.length ? stored : defaultTestimonials;
  } catch { return defaultTestimonials; }
}

function AlumniCard({ t }) {
  const quote = t.quote || t.text || '';
  return (
    <div className="bg-[#111] border border-white/8 rounded-2xl p-6 flex flex-col gap-4 hover:border-white/20 transition-all duration-300">
      {/* Package badge */}
      {t.package && (
        <div className="flex items-center justify-between">
          <span className="text-xs bg-white/5 text-gray-400 px-2.5 py-1 rounded-full border border-white/8 font-medium">
            {t.course}
          </span>
          <span className="text-white font-black text-sm">{t.package}</span>
        </div>
      )}

      {/* Quote */}
      <div className="flex-1">
        <Quote className="w-6 h-6 text-white/10 mb-2" />
        <p className="text-gray-300 text-sm leading-relaxed">"{quote}"</p>
      </div>

      {/* Stars */}
      {t.rating > 0 && (
        <div className="flex gap-0.5">
          {Array(Math.min(t.rating || 5, 5)).fill(0).map((_, i) => (
            <Star key={i} className="w-3.5 h-3.5 text-yellow-400" fill="currentColor" />
          ))}
        </div>
      )}

      {/* Person */}
      <div className="flex items-center gap-3 border-t border-white/5 pt-4">
        {t.avatar ? (
          <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full border border-white/10 object-cover" />
        ) : (
          <div className="w-10 h-10 rounded-full bg-white/10 border border-white/10 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
            {(t.name || '?')[0]}
          </div>
        )}
        <div className="min-w-0">
          <p className="text-white font-bold text-sm truncate">{t.name}</p>
          <p className="text-gray-500 text-xs truncate">{t.role}</p>
        </div>
      </div>
    </div>
  );
}

export default function AlumniPage() {
  const [allTestimonials, setAllTestimonials] = useState(loadTestimonials);
  const [search, setSearch] = useState('');

  // Live sync with Admin panel
  useEffect(() => {
    const refresh = () => setAllTestimonials(loadTestimonials());
    window.addEventListener('instructo:data', refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener('instructo:data', refresh);
      window.removeEventListener('storage', refresh);
    };
  }, []);

  const active = allTestimonials.filter(t => t.active !== false);

  const filtered = active.filter(t => {
    if (!search) return true;
    const q = search.toLowerCase();
    return (
      (t.name || '').toLowerCase().includes(q) ||
      (t.role || '').toLowerCase().includes(q) ||
      (t.course || '').toLowerCase().includes(q) ||
      (t.quote || t.text || '').toLowerCase().includes(q)
    );
  });

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Header />

      {/* Hero */}
      <section className="pt-28 pb-16 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-white text-sm mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
          <div className="section-tag">Alumni</div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
            Our Alumni — <span className="gradient-text">Real Stories</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mb-8">
            These are real people who made a real decision — and changed their career trajectory.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { val: '12,000+', label: 'Learners Placed' },
              { val: '400+', label: 'Hiring Companies' },
              { val: '25 LPA', label: 'Highest Package' },
              { val: '91%', label: 'Placement Rate' },
            ].map((s, i) => (
              <div key={i} className="bg-[#111] border border-white/8 rounded-xl p-5 text-center">
                <div className="text-white font-black text-2xl mb-1">{s.val}</div>
                <div className="text-gray-500 text-xs">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Search bar */}
      <div className="sticky top-16 z-40 bg-[#0a0a0a]/95 backdrop-blur-md border-b border-white/5 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="text"
              placeholder="Search by name, course, company..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full bg-[#111] border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-white/30 transition-colors"
            />
          </div>
          <p className="text-gray-500 text-sm">{filtered.length} {filtered.length === 1 ? 'story' : 'stories'}</p>
        </div>
      </div>

      {/* Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {filtered.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((t, i) => <AlumniCard key={t.id || i} t={t} />)}
          </div>
        ) : (
          <div className="text-center py-20">
            {search ? (
              <p className="text-gray-500">No alumni found for "{search}".</p>
            ) : (
              <p className="text-gray-500">No alumni stories yet. Add them via the <Link to="/admin" className="text-white underline">Admin Panel</Link>.</p>
            )}
          </div>
        )}
      </div>

      {/* CTA */}
      <div className="bg-[#050505] border-t border-white/5 py-16">
        <div className="max-w-2xl mx-auto text-center px-4">
          <TrendingUp className="w-8 h-8 text-white mx-auto mb-4" />
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">Be the next success story.</h2>
          <p className="text-gray-400 text-sm mb-6">Applications are open for the next cohort. Limited seats.</p>
          <Link to="/contact" className="btn-primary mx-auto">Apply in 2 Minutes →</Link>
        </div>
      </div>

      <Footer />
    </div>
  );
}
