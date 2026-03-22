import { useEffect, useRef, useState } from 'react';
import { Play, ArrowRight, TrendingUp, Briefcase } from 'lucide-react';

const stats = [
  { icon: <TrendingUp className="w-4 h-4" />, value: '250+', label: 'Projects Built by Learners' },
  { icon: <Briefcase className="w-4 h-4" />, value: '400+', label: 'Companies Hiring from Our Network' },
  { icon: <TrendingUp className="w-4 h-4" />, value: '25 LPA', label: 'Top Offers from Our Network' },
];

function CountUp({ target, duration = 1800 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const num = parseInt(target.replace(/\D/g, ''));
          const step = Math.ceil(num / (duration / 16));
          let current = 0;
          const timer = setInterval(() => {
            current = Math.min(current + step, num);
            setCount(current);
            if (current >= num) clearInterval(timer);
          }, 16);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration]);

  const suffix = target.replace(/[0-9]/g, '').trim();
  return <span ref={ref}>{count}{suffix}</span>;
}

export default function Hero() {
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef(null);

  const handlePlay = () => {
    setPlaying(true);
    videoRef.current?.play();
  };

  return (
    <section className="relative min-h-screen flex items-center pt-16 pb-16 overflow-hidden bg-[#0a0a0a]">
      {/* Subtle grid background */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }}
      />
      {/* Glow effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white/3 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-white/2 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* Video — on mobile shows SECOND (order-2), on desktop shows FIRST (order-1) */}
          <div className="relative order-2 lg:order-1">
            <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-[#111] aspect-video">
              <video
                ref={videoRef}
                className="w-full h-full object-cover"
                src="https://www.w3schools.com/html/mov_bbb.mp4"
                poster="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&auto=format&fit=crop"
                loop
                muted
                playsInline
              />
              {!playing && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm">
                  <button
                    onClick={handlePlay}
                    className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform group"
                  >
                    <Play className="w-6 h-6 text-black ml-1 group-hover:scale-110 transition-transform" fill="black" />
                  </button>
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="bg-black/70 backdrop-blur-md rounded-lg px-4 py-3 border border-white/10">
                      <p className="text-white text-sm font-medium">Watch: How Our Alumni Got Placed</p>
                      <p className="text-gray-400 text-xs mt-0.5">2 min success story</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

          </div>

          {/* Content — on mobile shows FIRST (order-1), on desktop shows SECOND (order-2) */}
          <div className="order-1 lg:order-2">
            <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-extrabold leading-[1.1] tracking-tight mb-6">
              From Learning{' '}
              <span className="gradient-text">to Earning</span>{' '}
              in Tech Careers
            </h1>

            {/* Stats Grid — always 3 columns side by side */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-8">
              {stats.map((stat, i) => (
                <div
                  key={i}
                  className="bg-[#111] border border-white/8 rounded-xl px-2 sm:px-4 py-3 sm:py-4 hover:border-white/20 transition-colors"
                >
                  <div className="flex items-center gap-1 text-gray-400 mb-1.5 text-xs">
                    {stat.icon}
                  </div>
                  <div className="text-white font-extrabold text-lg sm:text-2xl leading-none mb-1">
                    {stat.value === '25 LPA' ? stat.value : <><CountUp target={stat.value} /></>}
                  </div>
                  <div className="text-gray-500 text-[10px] sm:text-xs leading-snug">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-3">
              <a href="#programs" className="btn-primary">
                Apply in 2 Minutes <ArrowRight className="w-4 h-4" />
              </a>
              <a href="/webinar" className="btn-outline">
                Join Free Webinar
              </a>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
