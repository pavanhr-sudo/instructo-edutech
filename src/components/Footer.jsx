import { useState, useEffect } from 'react';
import { Twitter, Linkedin, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { subscribeCollection, CATS_COL } from '../firebase';

const SETTINGS_KEY = 'instructo_settings';

function loadSettings() {
  try {
    const s = JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}');
    return {
      phone: s.phone || '+91 80000 12345',
      email: s.email || 'hello@instructo.in',
      address: s.address || 'Bangalore, India',
      social: s.social || {},
    };
  } catch {
    return { phone: '+91 80000 12345', email: 'hello@instructo.in', address: 'Bangalore, India', social: {} };
  }
}

const companyLinks = [
  { label: 'About Us', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Webinars', href: '/webinar' },
  { label: 'Alumni', href: '/alumni' },
  { label: 'Contact', href: '/contact' },
];

const resourceLinks = [
  { label: 'Free Webinars', href: '/webinar' },
  { label: 'Alumni Stories', href: '/alumni' },
  { label: 'Blog & Tips', href: '/blog' },
  { label: 'Apply Now', href: '/contact' },
];

const legalLinks = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms of Service', href: '/terms' },
  { label: 'Refund Policy', href: '/refund' },
  { label: 'Cookie Policy', href: '/cookies' },
];

export default function Footer() {
  const [categories, setCategories] = useState([]);
  const [settings, setSettings] = useState(loadSettings);

  useEffect(() => {
    const unsub = subscribeCollection(CATS_COL, (items) => {
      setCategories((items || []).filter(c => c.active));
    });
    return unsub;
  }, []);

  useEffect(() => {
    const refresh = () => setSettings(loadSettings());
    window.addEventListener('instructo:data', refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener('instructo:data', refresh);
      window.removeEventListener('storage', refresh);
    };
  }, []);

  const programLinks = categories.length
    ? categories.map(c => ({ label: c.name, href: `/#programs` }))
    : [
        { label: 'Full Stack Dev', href: '/#programs' },
        { label: 'Data Science', href: '/#programs' },
        { label: 'Cloud & DevOps', href: '/#programs' },
      ];

  const { phone, email, address, social } = settings;

  return (
    <footer id="contact" className="bg-[#070707] border-t border-white/8">
      {/* Apply CTA Banner */}
      <div className="bg-white py-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-black font-extrabold text-3xl sm:text-4xl mb-3">
            Ready to Start Your Tech Career?
          </h2>
          <p className="text-black/60 mb-7 text-base">
            Join thousands of learners. Apply for our next batch — limited seats available.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link to="/contact" className="bg-black text-white font-bold px-8 py-3.5 rounded-xl hover:bg-black/80 transition-colors text-sm">
              Apply in 2 Minutes →
            </Link>
            <a href={`tel:${phone.replace(/\s/g, '')}`} className="border border-black/20 text-black font-semibold px-8 py-3.5 rounded-xl hover:bg-black/5 transition-colors text-sm flex items-center gap-2">
              <Phone className="w-4 h-4" /> Talk to Counsellor
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-10 mb-14">
          {/* Brand col */}
          <div className="col-span-2 lg:col-span-2">
            <Link to="/" className="inline-block mb-5">
              <img src="/logo.webp" alt="Instructo Edutech" className="h-12 w-auto object-contain" />
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed mb-5">
              India's fastest-growing tech education platform. From learning to earning — we walk every step with you.
            </p>
            <div className="flex items-center gap-3 mb-6">
              {[
                { icon: <Twitter className="w-4 h-4" />, href: social.twitter || '#' },
                { icon: <Linkedin className="w-4 h-4" />, href: social.linkedin || '#' },
                { icon: <Instagram className="w-4 h-4" />, href: social.instagram || '#' },
                { icon: <Youtube className="w-4 h-4" />, href: social.youtube || '#' },
              ].map((s, i) => (
                <a key={i} href={s.href} className="w-9 h-9 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:border-white/30 transition-colors">
                  {s.icon}
                </a>
              ))}
            </div>
            <div className="space-y-2.5">
              <a href={`mailto:${email}`} className="flex items-center gap-2.5 text-gray-500 hover:text-gray-300 transition-colors text-sm">
                <Mail className="w-4 h-4 flex-shrink-0" /> {email}
              </a>
              <a href={`tel:${phone.replace(/\s/g, '')}`} className="flex items-center gap-2.5 text-gray-500 hover:text-gray-300 transition-colors text-sm">
                <Phone className="w-4 h-4 flex-shrink-0" /> {phone}
              </a>
              <div className="flex items-start gap-2.5 text-gray-500 text-sm">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" /> {address}
              </div>
            </div>
          </div>

          {/* Programs */}
          <div>
            <h4 className="text-white font-bold text-sm mb-5">Programs</h4>
            <ul className="space-y-3">
              {programLinks.map((item, i) => (
                <li key={i}>
                  <Link to={item.href} className="text-gray-500 hover:text-gray-200 transition-colors text-sm">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-bold text-sm mb-5">Company</h4>
            <ul className="space-y-3">
              {companyLinks.map((item, i) => (
                <li key={i}>
                  <Link to={item.href} className="text-gray-500 hover:text-gray-200 transition-colors text-sm">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-white font-bold text-sm mb-5">Resources</h4>
            <ul className="space-y-3">
              {resourceLinks.map((item, i) => (
                <li key={i}>
                  <Link to={item.href} className="text-gray-500 hover:text-gray-200 transition-colors text-sm">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-bold text-sm mb-5">Legal</h4>
            <ul className="space-y-3">
              {legalLinks.map((item, i) => (
                <li key={i}>
                  <Link to={item.href} className="text-gray-500 hover:text-gray-200 transition-colors text-sm">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-xs">© 2026 Instructo Edutech. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-gray-500 text-xs">All systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
