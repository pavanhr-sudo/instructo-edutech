import { useEffect, useRef, useState } from 'react';

const steps = [
  {
    number: '01',
    year: 'Week 1–2',
    title: 'Foundation & Onboarding',
    desc: 'Get oriented with your learning dashboard, meet your mentor cohort, and build your personalized roadmap aligned to your career goal.',
    icon: '🎯',
    side: 'left',
  },
  {
    number: '02',
    year: 'Month 1–2',
    title: 'Core Skill Building',
    desc: 'Dive deep into fundamentals with structured modules, live sessions, doubt resolution, and daily coding challenges to build muscle memory.',
    icon: '🧠',
    side: 'right',
  },
  {
    number: '03',
    year: 'Month 3–4',
    title: 'Hands-On Projects',
    desc: 'Build 5+ industry-grade projects under mentorship. Each project is GitHub-showcased and designed to impress hiring managers.',
    icon: '🛠️',
    side: 'left',
  },
  {
    number: '04',
    year: 'Month 5',
    title: 'Interview Preparation',
    desc: 'Intensive DSA, system design, and mock interviews with industry professionals. Resume building, LinkedIn optimization, and personal branding.',
    icon: '💼',
    side: 'right',
  },
  {
    number: '05',
    year: 'Month 6',
    title: 'Placement Drives',
    desc: 'Access exclusive hiring events, connect directly with 400+ partner companies, and get matched to roles aligned to your skill level and aspirations.',
    icon: '🚀',
    side: 'left',
  },
  {
    number: '06',
    year: 'Ongoing',
    title: 'Alumni Network & Growth',
    desc: 'Join a lifelong community of 12,000+ alumni. Access upskilling content, referrals, and exclusive job opportunities even after placement.',
    icon: '🌐',
    side: 'right',
  },
];

function StepItem({ step, index }) {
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
      { threshold: 0.3 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const isLeft = step.side === 'left';

  return (
    <div
      ref={ref}
      className={`relative flex items-start gap-0 mb-12 transition-all duration-700 ease-out ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* Desktop: alternating layout */}
      <div className="hidden md:grid md:grid-cols-[1fr_auto_1fr] w-full items-start gap-0">
        {/* Left content */}
        <div className={`pr-10 ${isLeft ? 'text-right' : ''}`}>
          {isLeft && (
            <div className="bg-[#111] border border-white/10 rounded-2xl p-6 ml-auto max-w-md hover:border-white/20 transition-colors card-hover">
              <div className="flex items-center gap-3 mb-3 justify-end">
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{step.year}</div>
                <span className="text-xl">{step.icon}</span>
              </div>
              <h3 className="text-white font-extrabold text-lg mb-2">{step.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
            </div>
          )}
        </div>

        {/* Center dot */}
        <div className="flex flex-col items-center relative">
          <div
            className={`w-12 h-12 rounded-full border-2 flex items-center justify-center z-10 transition-all duration-500 ${
              visible
                ? 'bg-white border-white text-black shadow-lg shadow-white/20'
                : 'bg-[#111] border-white/20 text-gray-500'
            }`}
          >
            <span className="text-xs font-black">{step.number}</span>
          </div>
        </div>

        {/* Right content */}
        <div className={`pl-10`}>
          {!isLeft && (
            <div className="bg-[#111] border border-white/10 rounded-2xl p-6 max-w-md hover:border-white/20 transition-colors card-hover">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-xl">{step.icon}</span>
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{step.year}</div>
              </div>
              <h3 className="text-white font-extrabold text-lg mb-2">{step.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
            </div>
          )}
        </div>
      </div>

      {/* Mobile layout */}
      <div className="flex md:hidden gap-4 w-full">
        <div className="flex flex-col items-center">
          <div
            className={`w-10 h-10 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all duration-500 ${
              visible ? 'bg-white border-white text-black' : 'bg-[#111] border-white/20 text-gray-500'
            }`}
          >
            <span className="text-[10px] font-black">{step.number}</span>
          </div>
          {index < steps.length - 1 && (
            <div className={`w-0.5 flex-1 mt-2 transition-all duration-700 ${visible ? 'bg-white/20' : 'bg-white/5'}`} style={{ minHeight: '40px' }} />
          )}
        </div>
        <div className="flex-1 pb-4">
          <div className="bg-[#111] border border-white/10 rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-lg">{step.icon}</span>
              <span className="text-xs text-gray-500 font-semibold uppercase tracking-wider">{step.year}</span>
            </div>
            <h3 className="text-white font-extrabold text-base mb-2">{step.title}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Journey() {
  return (
    <section id="journey" className="py-14 md:py-20 bg-[#0a0a0a] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="section-tag">Roadmap</div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-4">
            Your Learning Journey
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto text-base">
            A structured, mentor-guided path from zero to your first tech offer.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line - desktop */}
          <div className="hidden md:block absolute left-1/2 top-6 bottom-6 w-px bg-gradient-to-b from-transparent via-white/15 to-transparent transform -translate-x-1/2" />

          {steps.map((step, i) => (
            <StepItem key={i} step={step} index={i} />
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-8">
          <a href="/contact" className="btn-primary mx-auto">
            Get My Career Roadmap →
          </a>
        </div>
      </div>
    </section>
  );
}
