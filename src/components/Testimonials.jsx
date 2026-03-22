import { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const LS_KEY = 'instructo_testimonials';

const defaultTestimonials = [
  { id: 1, name: 'Rahul Sharma', role: 'Software Engineer @ Google', avatar: 'https://i.pravatar.cc/80?img=11', rating: 5, text: "Instructo completely changed my trajectory. I was stuck in a non-tech role for 3 years. Within 6 months of their Full Stack program, I landed at Google with a 24 LPA package. The 1:1 mentorship and mock interviews were game-changers.", course: 'Full Stack Development', package: '24 LPA', active: true },
  { id: 2, name: 'Priya Nair', role: 'Data Scientist @ Microsoft', avatar: 'https://i.pravatar.cc/80?img=5', rating: 5, text: "The Data Science bootcamp was incredibly hands-on. Real datasets, real projects, and a mentor who had actually worked at a top MNC. I got 3 offers in the first week of placement drives.", course: 'Data Science & AI', package: '22 LPA', active: true },
  { id: 3, name: 'Arjun Mehta', role: 'DevOps Engineer @ Amazon', avatar: 'https://i.pravatar.cc/80?img=17', rating: 5, text: "The Cloud & DevOps track is absolutely world-class. I went from zero AWS knowledge to getting AWS certified and landing a role at Amazon in 5 months. The community here is also incredibly supportive.", course: 'Cloud & DevOps', package: '20 LPA', active: true },
  { id: 4, name: 'Sneha Reddy', role: 'Frontend Engineer @ Razorpay', avatar: 'https://i.pravatar.cc/80?img=9', rating: 5, text: "I had tried two other platforms before Instructo. Nothing compared. The live doubt sessions at 11pm when I was stuck, the weekend workshops, the resume help — they went above and beyond.", course: 'Frontend Engineering', package: '18 LPA', active: true },
  { id: 5, name: 'Karthik Iyer', role: 'ML Engineer @ Flipkart', avatar: 'https://i.pravatar.cc/80?img=22', rating: 5, text: "The GenAI module was incredible — built a full RAG pipeline product that impressed every interviewer. Instructo's curriculum is literally from the future.", course: 'Machine Learning', package: '25 LPA', active: true },
  { id: 6, name: 'Anjali Gupta', role: 'Security Analyst @ Wipro Digital', avatar: 'https://i.pravatar.cc/80?img=25', rating: 5, text: "Cybersecurity is a niche field and Instructo's program had the depth I needed. CEH-aligned content, real penetration testing labs, and a mentor who was an actual ethical hacker.", course: 'Cybersecurity', package: '16 LPA', active: true },
];

function loadTestimonials() {
  try {
    const stored = JSON.parse(localStorage.getItem(LS_KEY) || '[]');
    return stored.length ? stored : defaultTestimonials;
  } catch { return defaultTestimonials; }
}

function TestimonialCard({ t }) {
  return (
    <div className="bg-[#111] border border-white/10 rounded-2xl p-7 flex flex-col gap-5 hover:border-white/20 transition-all duration-300">
      <Quote className="w-8 h-8 text-white/10" />
      <p className="text-gray-300 text-[15px] leading-relaxed flex-1">"{t.text || t.quote}"</p>
      <div className="flex items-center gap-1 mb-1">
        {Array(Math.min(t.rating || 5, 5)).fill(0).map((_, i) => (
          <Star key={i} className="w-3.5 h-3.5 text-yellow-400" fill="currentColor" />
        ))}
      </div>
      <div className="flex items-center justify-between border-t border-white/5 pt-5">
        <div className="flex items-center gap-3">
          {t.avatar ? (
            <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full border border-white/10 object-cover" />
          ) : (
            <div className="w-10 h-10 rounded-full border border-white/10 bg-white/10 flex items-center justify-center text-white font-bold text-sm">
              {(t.name || '?')[0]}
            </div>
          )}
          <div>
            <div className="text-white font-bold text-sm">{t.name}</div>
            <div className="text-gray-500 text-xs">{t.role}</div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-white font-black text-sm">{t.package}</div>
          <div className="text-gray-600 text-xs">{t.course}</div>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const [allTestimonials, setAllTestimonials] = useState(loadTestimonials);
  const [page, setPage] = useState(0);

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
  const perPage = 3;
  const total = Math.ceil(active.length / perPage);
  const visible = active.slice(page * perPage, page * perPage + perPage);

  return (
    <section id="testimonials" className="py-14 md:py-20 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="section-tag">Success Stories</div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-4">
            What Our Alumni Say
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto text-base">
            Real stories from real learners who transformed their careers with Instructo.
          </p>
        </div>

        {/* Stats bar */}
        <div className="grid grid-cols-3 gap-4 mb-12 max-w-2xl mx-auto">
          {[
            { val: '4.9/5', label: 'Average Rating' },
            { val: `${active.length}+`, label: 'Success Stories' },
            { val: '91%', label: 'Placement Rate' },
          ].map((s, i) => (
            <div key={i} className="text-center">
              <div className="text-white font-black text-2xl sm:text-3xl">{s.val}</div>
              <div className="text-gray-500 text-xs mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Cards */}
        {active.length === 0 ? (
          <p className="text-center text-gray-500 py-12">No testimonials yet.</p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
            {visible.map((t, i) => (
              <TestimonialCard key={t.id || i} t={t} />
            ))}
          </div>
        )}

        {/* Pagination */}
        {total > 1 && (
          <div className="flex items-center justify-center gap-4">
            <button onClick={() => setPage(Math.max(0, page - 1))} disabled={page === 0}
              className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-gray-400 hover:text-white hover:border-white/40 disabled:opacity-30 transition-all">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-2">
              {Array(total).fill(0).map((_, i) => (
                <button key={i} onClick={() => setPage(i)}
                  className={`transition-all rounded-full ${page === i ? 'w-6 h-2 bg-white' : 'w-2 h-2 bg-white/20 hover:bg-white/40'}`} />
              ))}
            </div>
            <button onClick={() => setPage(Math.min(total - 1, page + 1))} disabled={page === total - 1}
              className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-gray-400 hover:text-white hover:border-white/40 disabled:opacity-30 transition-all">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Bottom CTA */}
        <div className="text-center mt-12 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a href="/alumni" className="btn-outline">See All Alumni Stories →</a>
          <a href="/contact" className="btn-primary">Apply in 2 Minutes →</a>
        </div>
      </div>
    </section>
  );
}
