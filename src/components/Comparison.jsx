import { Check, X, Minus } from 'lucide-react';

const features = [
  { label: 'Live 1:1 Mentorship', instructo: true, others: false },
  { label: 'Placement Guarantee', instructo: true, others: false },
  { label: 'Industry Project Portfolio', instructo: true, others: 'partial' },
  { label: 'Curriculum Updated Quarterly', instructo: true, others: false },
  { label: 'Certification from Global Partners', instructo: true, others: 'partial' },
  { label: 'Mock Interviews with Practitioners', instructo: true, others: false },
  { label: 'Direct Company Referrals', instructo: true, others: false },
  { label: 'Lifetime Community Access', instructo: true, others: false },
  { label: 'EMI & Scholarship Options', instructo: true, others: 'partial' },
  { label: 'Dedicated Career Manager', instructo: true, others: false },
];

function Cell({ val, highlight }) {
  if (val === true)
    return (
      <div className={`flex flex-col items-center gap-1.5 ${highlight ? '' : ''}`}>
        <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full ${highlight ? 'bg-white' : 'bg-white/8'}`}>
          <Check className={`w-4 h-4 ${highlight ? 'text-black' : 'text-green-400'}`} strokeWidth={3} />
        </span>
        {highlight && <span className="text-[10px] font-bold text-white/60 uppercase tracking-wider hidden sm:block">Yes</span>}
      </div>
    );
  if (val === false)
    return (
      <div className="flex flex-col items-center gap-1.5">
        <span className="inline-flex items-center justify-center w-8 h-8 bg-white/5 rounded-full">
          <X className="w-4 h-4 text-red-400/70" strokeWidth={2.5} />
        </span>
        <span className="text-[10px] font-medium text-white/30 hidden sm:block">No</span>
      </div>
    );
  return (
    <div className="flex flex-col items-center gap-1.5">
      <span className="inline-flex items-center justify-center w-8 h-8 bg-white/5 rounded-full">
        <Minus className="w-4 h-4 text-yellow-400/70" strokeWidth={2.5} />
      </span>
      <span className="text-[10px] font-medium text-white/30 hidden sm:block">Partial</span>
    </div>
  );
}

export default function Comparison() {
  return (
    <section id="comparison" className="py-14 md:py-24 bg-[#050505] relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/[0.015] rounded-full blur-3xl" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="section-tag">Why Instructo</div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-4">
            How Are We Different<br className="hidden sm:block" /> From Others?
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto text-base">
            Generic platforms give you content. We give you a career. Here's what sets us apart.
          </p>
        </div>

        {/* Table */}
        <div className="rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
          {/* Column headers */}
          <div className="grid grid-cols-[1fr_160px_160px] bg-[#111] border-b border-white/10">
            <div className="px-6 py-5 text-gray-500 text-xs font-semibold uppercase tracking-widest">
              What You Get
            </div>
            <div className="px-6 py-5 flex flex-col items-center gap-1 border-l border-white/5 bg-white/[0.04]">
              <div className="flex items-center gap-1.5 bg-white text-black text-xs font-black px-3 py-1.5 rounded-full">
                <span className="text-base leading-none">✦</span> Instructo
              </div>
              <p className="text-[10px] text-white/40 mt-1 font-medium">Career-first</p>
            </div>
            <div className="px-6 py-5 flex flex-col items-center gap-1 border-l border-white/5">
              <div className="text-gray-400 text-sm font-bold">Others</div>
              <p className="text-[10px] text-white/30 font-medium">Generic platforms</p>
            </div>
          </div>

          {/* Feature rows */}
          {features.map((f, i) => (
            <div
              key={i}
              className={`grid grid-cols-[1fr_160px_160px] items-center border-b border-white/5 last:border-0 transition-colors hover:bg-white/[0.02] ${
                i % 2 === 0 ? 'bg-[#0a0a0a]' : 'bg-[#0c0c0c]'
              }`}
            >
              <div className="px-6 py-4 text-gray-200 text-sm font-medium">{f.label}</div>
              <div className="px-6 py-4 flex justify-center border-l border-white/5 bg-white/[0.02]">
                <Cell val={f.instructo} highlight />
              </div>
              <div className="px-6 py-4 flex justify-center border-l border-white/5">
                <Cell val={f.others} />
              </div>
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="flex items-center justify-center gap-6 mt-6 text-xs text-gray-500 flex-wrap gap-y-2">
          <span className="flex items-center gap-2">
            <span className="w-5 h-5 bg-white rounded-full flex items-center justify-center flex-shrink-0">
              <Check className="w-3 h-3 text-black" strokeWidth={3} />
            </span>
            Fully included
          </span>
          <span className="flex items-center gap-2">
            <span className="w-5 h-5 bg-white/8 rounded-full flex items-center justify-center flex-shrink-0">
              <Minus className="w-3 h-3 text-yellow-400" />
            </span>
            Partially available
          </span>
          <span className="flex items-center gap-2">
            <span className="w-5 h-5 bg-white/8 rounded-full flex items-center justify-center flex-shrink-0">
              <X className="w-3 h-3 text-red-400" />
            </span>
            Not included
          </span>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a href="/contact" className="btn-primary mx-auto">
            Start with Instructo →
          </a>
        </div>
      </div>
    </section>
  );
}
