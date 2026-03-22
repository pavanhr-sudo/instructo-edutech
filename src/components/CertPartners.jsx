const partners = [
  {
    name: 'IBM',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg',
    desc: 'IBM Certified Developer',
    color: '#1F70C1',
  },
  {
    name: 'Microsoft',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg',
    desc: 'Microsoft Certified Professional',
    color: '#00A4EF',
  },
  {
    name: 'Cisco',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/0/08/Cisco_logo_blue_2016.svg',
    desc: 'Cisco Networking Academy',
    color: '#1BA0D7',
  },
  {
    name: 'Zoho',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/9/9c/Zoho-logo.png',
    desc: 'Zoho Certified Professional',
    color: '#E42527',
  },
];

export default function CertPartners() {
  return (
    <section id="certifications" className="py-14 md:py-20 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="section-tag">Certifications</div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-4">
            Our Certification Partners
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto text-base">
            Earn globally recognized certifications alongside your program — credentials that matter to hiring managers.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {partners.map((p, i) => (
            <div
              key={i}
              className="bg-[#111] border border-white/8 rounded-2xl p-8 flex flex-col items-center justify-center gap-5 card-hover hover:border-white/20 group"
            >
              <div className="w-16 h-16 bg-[#1a1a1a] rounded-xl flex items-center justify-center p-3">
                <img
                  src={p.logo}
                  alt={p.name}
                  className="max-w-full max-h-full object-contain filter brightness-0 invert opacity-70 group-hover:opacity-100 transition-opacity"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.parentElement.innerHTML = `<span class="text-white font-black text-xl">${p.name[0]}</span>`;
                  }}
                />
              </div>
              <div className="text-center">
                <div className="text-white font-extrabold text-base mb-1">{p.name}</div>
                <div className="text-gray-500 text-xs">{p.desc}</div>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                <span className="text-green-400 text-xs font-medium">Recognized Globally</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-500 text-sm mb-4">Certifications included with select programs</p>
          <a href="#programs" className="btn-outline mx-auto">
            View Programs with Certs →
          </a>
        </div>
      </div>
    </section>
  );
}
