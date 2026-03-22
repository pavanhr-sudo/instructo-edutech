import { useEffect, useRef, useState } from 'react';
import { Bot, FileText, Zap, ArrowRight, Sparkles } from 'lucide-react';

const features = [
  {
    icon: <Bot className="w-6 h-6" />,
    tag: 'AI-Powered',
    title: 'AI Mock Interviews',
    hook: 'Not sure if you\'re ready? Test yourself with AI before the real interview.',
    desc: 'Simulate real interview scenarios with our AI interviewer. Get instant analysis on your answers, confidence, and technical depth.',
    bullets: [
      'Role-specific question banks (FAANG, MNCs, startups)',
      'Real-time speech & answer analysis',
      'Improvement tips after each session',
    ],
    cta: 'Start Mock Interview',
    ctaStyle: 'btn-primary',
    gradient: 'from-white/5 to-white/0',
    accentColor: 'text-white',
  },
  {
    icon: <FileText className="w-6 h-6" />,
    tag: 'ATS Optimized',
    title: 'AI Resume Builder',
    hook: 'Build a resume that actually gets shortlisted.',
    desc: 'Stop getting filtered out before a human even reads your resume. Our AI creates ATS-friendly, role-targeted resumes in minutes.',
    bullets: [
      'Smart keyword suggestions per job role',
      'ATS compatibility score checker',
      '1-click formatting for any company\'s style',
    ],
    cta: 'Build My Resume',
    ctaStyle: 'btn-primary',
    gradient: 'from-white/5 to-white/0',
    accentColor: 'text-white',
  },
  {
    icon: <Zap className="w-6 h-6" />,
    tag: 'Instant',
    title: 'Instant Feedback',
    hook: 'Know exactly what to fix — before the interviewer tells you.',
    desc: 'Get detailed feedback on your answers, communication, technical accuracy, and presentation. Improve with every practice round.',
    bullets: [
      'Scored feedback per answer (1–10)',
      'Communication & clarity analysis',
      'Personalized study plan based on gaps',
    ],
    cta: 'Get Instant Feedback',
    ctaStyle: 'btn-primary',
    gradient: 'from-white/5 to-white/0',
    accentColor: 'text-white',
  },
];

function FeatureCard({ f, index }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { setVisible(true); obs.disconnect(); }
      },
      { threshold: 0.2 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`bg-gradient-to-b ${f.gradient} bg-[#111] border border-white/8 rounded-2xl p-7 flex flex-col gap-5 card-hover hover:border-white/20 transition-all duration-700 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 120}ms` }}
    >
      <div className="flex items-center justify-between">
        <div className="w-12 h-12 bg-white/8 rounded-xl flex items-center justify-center text-white border border-white/10">
          {f.icon}
        </div>
        <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/5 text-gray-400 border border-white/10 flex items-center gap-1">
          <Sparkles className="w-2.5 h-2.5" /> {f.tag}
        </span>
      </div>

      <div>
        <p className="text-gray-400 text-xs italic mb-2">"{f.hook}"</p>
        <h3 className="text-white font-extrabold text-xl mb-2">{f.title}</h3>
        <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
      </div>

      <ul className="space-y-2">
        {f.bullets.map((b, i) => (
          <li key={i} className="flex items-start gap-2.5 text-sm text-gray-400">
            <span className="mt-0.5 w-4 h-4 rounded-full bg-white/8 flex-shrink-0 flex items-center justify-center">
              <span className="w-1.5 h-1.5 rounded-full bg-white/60" />
            </span>
            {b}
          </li>
        ))}
      </ul>

      <a
        href="#contact"
        className="mt-auto flex items-center gap-2 text-white text-sm font-bold hover:gap-3 transition-all group"
      >
        {f.cta} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </a>
    </div>
  );
}

export default function AIPlacement() {
  return (
    <section id="ai-placement" className="py-14 md:py-20 bg-[#0a0a0a] relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-white/2 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-14">
          <div className="section-tag flex items-center gap-1.5 justify-center mx-auto w-fit">
            <Sparkles className="w-3 h-3" /> AI-Powered
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-4">
            Practice for Placements<br className="hidden sm:block" /> with AI
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto text-base">
            Don't walk into an interview cold. Our AI tools give you the edge that separates placed students from the rest.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <FeatureCard key={i} f={f} index={i} />
          ))}
        </div>

        {/* CTA strip */}
        <div className="mt-12 text-center">
          <p className="text-gray-500 text-sm mb-4">Available for all enrolled students — no extra cost.</p>
          <a href="#contact" className="btn-primary mx-auto">
            Apply in 2 Minutes →
          </a>
        </div>
      </div>
    </section>
  );
}
