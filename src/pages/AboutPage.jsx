import { Link } from 'react-router-dom';
import { ArrowLeft, Target, Heart, Zap, Users } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const team = [
  { name: 'Arun Kumar', role: 'Founder & CEO', bio: 'Ex-Google, IIT Bombay. Built Instructo to solve the placement gap he experienced firsthand.', avatar: 'https://i.pravatar.cc/100?img=11' },
  { name: 'Preethi Nair', role: 'Head of Curriculum', bio: 'Ex-Amazon, 10+ years in tech education. Designed programs for 50,000+ learners.', avatar: 'https://i.pravatar.cc/100?img=5' },
  { name: 'Rohan Desai', role: 'Head of Placements', bio: 'Built hiring pipelines at 3 unicorn startups. Manages our 400+ company placement network.', avatar: 'https://i.pravatar.cc/100?img=33' },
  { name: 'Lakshmi Rajan', role: 'Lead Mentor (Data Science)', bio: 'PhD in ML from IISc. Mentored 2,000+ students into data roles at top companies.', avatar: 'https://i.pravatar.cc/100?img=44' },
];

const values = [
  { icon: <Target className="w-6 h-6" />, title: 'Outcome First', desc: 'We measure success by job offers, not course completions. Every decision is made with your career outcome in mind.' },
  { icon: <Heart className="w-6 h-6" />, title: 'Genuine Care', desc: 'Our mentors stay with you until you land — no ghost mode after enrollment. Real support, not chatbots.' },
  { icon: <Zap className="w-6 h-6" />, title: 'Build, Don\'t Memorize', desc: 'Portfolios beat certificates. We make you build things that employers can actually evaluate.' },
  { icon: <Users className="w-6 h-6" />, title: 'Community Driven', desc: 'A community of 12,000+ alumni who actively refer, support, and grow together.' },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Header />

      <section className="pt-28 pb-16 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-white text-sm mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back
          </Link>
          <div className="max-w-3xl">
            <div className="section-tag">About Us</div>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-6">
              We Built Instructo<br />Because <span className="gradient-text">We Felt the Gap.</span>
            </h1>
            <p className="text-gray-400 text-lg leading-relaxed mb-4">
              Our founder Arun spent 2 years applying to tech companies after an engineering degree — getting filtered by ATS, rejected in interviews, and unsupported by his college. He eventually got into Google after self-teaching. But that process took too long and was too hard alone.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed">
              Instructo was built to compress that journey. With the right mentors, projects, and placement support — you shouldn't need 2 years. You need 6 months.
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 gap-8 items-center">
            <div>
              <div className="section-tag">Mission</div>
              <h2 className="text-3xl font-extrabold text-white mb-4">Make world-class tech education accessible — and actually get people hired.</h2>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { val: '2020', label: 'Founded' },
                { val: '12,000+', label: 'Learners' },
                { val: '400+', label: 'Hiring Partners' },
                { val: '91%', label: 'Placement Rate' },
              ].map((s, i) => (
                <div key={i} className="bg-[#111] border border-white/8 rounded-xl p-5 text-center">
                  <div className="text-white font-black text-2xl mb-1">{s.val}</div>
                  <div className="text-gray-500 text-xs">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-[#050505] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-tag">Values</div>
          <h2 className="text-3xl font-extrabold text-white mb-10">What we stand for</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v, i) => (
              <div key={i} className="bg-[#111] border border-white/8 rounded-2xl p-6 card-hover hover:border-white/20 transition-all">
                <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center text-white mb-4">{v.icon}</div>
                <h3 className="text-white font-bold mb-2">{v.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-tag">Team</div>
          <h2 className="text-3xl font-extrabold text-white mb-10">People behind Instructo</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((m, i) => (
              <div key={i} className="bg-[#111] border border-white/8 rounded-2xl p-6 text-center card-hover hover:border-white/20 transition-all">
                <img src={m.avatar} alt={m.name} className="w-16 h-16 rounded-full border-2 border-white/10 mx-auto mb-4" />
                <h3 className="text-white font-bold mb-0.5">{m.name}</h3>
                <p className="text-gray-500 text-xs mb-3">{m.role}</p>
                <p className="text-gray-400 text-sm leading-relaxed">{m.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <div className="bg-white py-12 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-black font-extrabold text-2xl mb-3">Want to join our mission?</h2>
          <p className="text-black/60 text-sm mb-6">We're hiring mentors, curriculum builders, and placement managers.</p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link to="/contact" className="bg-black text-white font-bold px-6 py-3 rounded-xl hover:bg-black/80 transition-colors text-sm">Apply as Student →</Link>
            <a href="mailto:careers@instructo.in" className="border border-black/20 text-black font-semibold px-6 py-3 rounded-xl hover:bg-black/5 transition-colors text-sm">Join Our Team →</a>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
