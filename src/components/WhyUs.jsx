import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';

const points = [
  {
    icon: '🎓',
    number: '01',
    title: 'Industry-First Curriculum',
    desc: 'Built with inputs from 200+ hiring managers across top tech companies. Updated quarterly to reflect what employers actually want in 2025.',
    stat: '95% curriculum relevance score',
  },
  {
    icon: '👨‍💼',
    number: '02',
    title: '1:1 Mentorship From Practitioners',
    desc: 'Every student gets a dedicated mentor from FAANG, unicorn startups, or product companies. Real guidance, not just recorded lectures.',
    stat: '8+ years avg. mentor experience',
  },
  {
    icon: '💼',
    number: '03',
    title: 'Guaranteed Placement Support',
    desc: '400+ hiring partners, mock interviews, resume reviews, and direct referrals. We stay with you until you get placed — no time limit.',
    stat: '91% placement rate',
  },
  {
    icon: '🏗️',
    number: '04',
    title: 'Build a Portfolio That Speaks',
    desc: 'Graduate with 5+ live projects deployed on the cloud, a polished GitHub, and a LinkedIn profile that gets recruiter DMs.',
    stat: '250+ projects built last year',
  },
];

function Card({ point, index }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`bg-[#0f0f0f] border border-white/8 rounded-2xl p-7 flex flex-col gap-4 card-hover hover:border-white/20 transition-all duration-700 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 120}ms` }}
    >
      <div className="flex items-start justify-between">
        <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center text-2xl">
          {point.icon}
        </div>
        <span className="text-[60px] leading-none font-black text-white/4 select-none">{point.number}</span>
      </div>
      <div>
        <h3 className="text-white font-extrabold text-lg mb-2">{point.title}</h3>
        <p className="text-gray-400 text-sm leading-relaxed">{point.desc}</p>
      </div>
      <div className="mt-auto pt-4 border-t border-white/5">
        <span className="text-xs font-semibold text-white bg-white/8 px-3 py-1.5 rounded-full">{point.stat}</span>
      </div>
    </div>
  );
}

export default function WhyUs() {
  return (
    <section id="why-us" className="py-14 md:py-20 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="section-tag">Why Instructo</div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-4">
            Why Choose Us?
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto text-base">
            We're not just another edtech. Here's what makes the Instructo experience different.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {points.map((point, i) => (
            <Card key={i} point={point} index={i} />
          ))}
        </div>

        {/* Banner CTA */}
        <div className="relative bg-white rounded-2xl p-8 sm:p-10 overflow-hidden">
          <div className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: 'radial-gradient(circle at 70% 50%, #000 0%, transparent 60%)',
            }}
          />
          <div className="relative flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-black font-extrabold text-xl sm:text-2xl mb-2">
                Ready to Transform Your Career?
              </h3>
              <p className="text-black/60 text-sm">
                Join 12,000+ learners who've already made the switch to tech.
              </p>
            </div>
            <a href="/contact" className="flex-shrink-0 bg-black text-white font-bold px-7 py-3.5 rounded-xl flex items-center gap-2 hover:bg-black/80 transition-colors whitespace-nowrap">
              Talk to a Mentor <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
