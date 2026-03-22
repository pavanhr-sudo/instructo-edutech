// Alumni / Hiring Companies Marquee — colored logos with hover animation
const companies = [
  { name: 'Google', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg' },
  { name: 'Microsoft', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg' },
  { name: 'Amazon', logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg' },
  { name: 'Meta', logo: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/Meta_Platforms_Inc._logo.svg' },
  { name: 'IBM', logo: 'https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg' },
  { name: 'Infosys', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/95/Infosys_logo.svg' },
  { name: 'Wipro', logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a0/Wipro_Primary_Logo_Color_RGB.svg' },
  { name: 'TCS', logo: 'https://upload.wikimedia.org/wikipedia/commons/b/b1/Tata_Consultancy_Services_Logo.svg' },
  { name: 'Accenture', logo: 'https://upload.wikimedia.org/wikipedia/commons/c/cd/Accenture.svg' },
  { name: 'Cognizant', logo: 'https://upload.wikimedia.org/wikipedia/commons/4/40/Cognizant_logo.svg' },
  { name: 'Capgemini', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2d/Capgemini_Logo.svg' },
  { name: 'Oracle', logo: 'https://upload.wikimedia.org/wikipedia/commons/5/50/Oracle_logo.svg' },
];

function LogoCard({ company }) {
  return (
    <div className="flex-shrink-0 mx-4 flex items-center justify-center w-40 h-16 bg-white/5 border border-white/8 rounded-xl px-5 py-3 transition-all duration-300 hover:border-white/25 hover:bg-white/10 hover:scale-105 hover:shadow-lg hover:shadow-white/5 cursor-pointer group">
      <img
        src={company.logo}
        alt={company.name}
        className="max-w-full max-h-9 object-contain transition-all duration-300 group-hover:scale-110"
        style={{ filter: 'none', opacity: 0.85 }}
        onMouseEnter={(e) => { e.currentTarget.style.opacity = '1'; }}
        onMouseLeave={(e) => { e.currentTarget.style.opacity = '0.85'; }}
        onError={(e) => {
          e.target.style.display = 'none';
          const span = e.target.parentNode.querySelector('.fallback-name');
          if (span) span.style.display = 'block';
        }}
      />
      <span className="fallback-name hidden text-gray-300 text-sm font-bold">{company.name}</span>
    </div>
  );
}

export default function AlumniSection() {
  const doubled = [...companies, ...companies];

  return (
    <section id="alumni" className="py-12 md:py-16 bg-[#0a0a0a] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 text-center">
        <div className="section-tag">Our Alumni Network</div>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-3">
          Our Alumni Work At
        </h2>
        <p className="text-gray-400 max-w-xl mx-auto text-base">
          400+ companies have hired from Instructo — from early-stage startups to Fortune 500s.
        </p>
      </div>

      {/* Row 1: Left to Right */}
      <div className="overflow-hidden mb-4">
        <div className="marquee-track">
          {doubled.map((c, i) => <LogoCard key={`r1-${i}`} company={c} />)}
        </div>
      </div>

      {/* Row 2: Right to Left */}
      <div className="overflow-hidden">
        <div className="marquee-track-reverse">
          {doubled.map((c, i) => <LogoCard key={`r2-${i}`} company={c} />)}
        </div>
      </div>

      {/* CTA */}
      <div className="text-center mt-12">
        <a href="/alumni" className="btn-outline mx-auto">
          Meet Our Alumni →
        </a>
      </div>
    </section>
  );
}
