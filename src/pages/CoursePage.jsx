import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, ChevronDown, ChevronUp, Star, Clock, Users, Award, Briefcase, Code, BookOpen, MessageSquare } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const courseData = {
  'full-stack-mern': {
    title: 'Full Stack MERN Development',
    tagline: 'From zero to deployed full-stack developer — with a job offer.',
    duration: '6 Months', students: '3,200+', rating: 4.9, reviews: 890, level: 'Beginner to Advanced',
    emoji: '💻',
    overview: 'Master MongoDB, Express.js, React, and Node.js while building 5+ production-grade applications. Designed for career-switchers and freshers who want to land a developer role.',
    tools: ['React', 'Node.js', 'MongoDB', 'Express', 'TypeScript', 'Docker', 'AWS', 'Git', 'PostgreSQL', 'Redis'],
    modules: [
      { title: 'Foundation: HTML, CSS & JavaScript', lessons: 12, duration: '2 weeks', topics: ['Semantic HTML5', 'CSS Grid & Flexbox', 'JavaScript ES6+', 'DOM manipulation'] },
      { title: 'React — Build Modern UIs', lessons: 18, duration: '3 weeks', topics: ['Components & props', 'Hooks & state', 'React Router', 'Context API'] },
      { title: 'Node.js & Express Backends', lessons: 15, duration: '3 weeks', topics: ['REST APIs', 'Authentication & JWT', 'Middleware', 'Error handling'] },
      { title: 'MongoDB & Database Design', lessons: 10, duration: '2 weeks', topics: ['Schema design', 'Aggregations', 'Indexing', 'Mongoose ORM'] },
      { title: 'Full Stack Projects (5 apps)', lessons: 20, duration: '6 weeks', topics: ['E-commerce app', 'Real-time chat', 'SaaS dashboard', 'Portfolio site', 'API integrations'] },
      { title: 'DevOps, Deployment & Interview Prep', lessons: 14, duration: '4 weeks', topics: ['AWS EC2 / S3', 'Docker basics', 'CI/CD pipelines', 'System design interviews'] },
    ],
    projects: [
      { name: 'E-Commerce Platform', desc: 'Full MERN e-commerce with payments, auth & admin panel', stack: ['React', 'Node.js', 'MongoDB', 'Stripe'] },
      { name: 'Real-Time Chat App', desc: 'WhatsApp-like messaging with WebSockets & group chats', stack: ['Socket.io', 'React', 'Express', 'MongoDB'] },
      { name: 'SaaS Analytics Dashboard', desc: 'Multi-tenant dashboard with charts, auth & subscriptions', stack: ['React', 'Node.js', 'PostgreSQL', 'Stripe'] },
    ],
    mentors: [
      { name: 'Rohit Verma', role: 'Senior SWE @ Google', exp: '9 years', avatar: 'https://i.pravatar.cc/60?img=11' },
      { name: 'Meera Patel', role: 'Tech Lead @ Flipkart', exp: '7 years', avatar: 'https://i.pravatar.cc/60?img=5' },
    ],
    faqs: [
      { q: 'Do I need prior coding experience?', a: 'No. This program starts from absolute basics. You need curiosity and consistency.' },
      { q: 'Is placement guaranteed?', a: 'We offer dedicated placement support including mock interviews, resume reviews, and direct company referrals. 91% of students get placed within 3 months of completing the program.' },
      { q: 'Can I do this while working?', a: 'Yes. The program is designed for 2–3 hours daily. Weekend batch options are available.' },
      { q: 'What if I miss a live session?', a: 'All sessions are recorded and available for replay within 24 hours.' },
    ],
  },
};

// Default fallback for unknown slugs
const defaultCourse = {
  title: 'Program Details', tagline: 'Explore this program and start your journey.', duration: '3–6 Months',
  students: '1,000+', rating: 4.8, reviews: 300, level: 'Beginner to Advanced', emoji: '🎓',
  overview: 'This is a world-class program designed to get you job-ready in tech.',
  tools: ['Relevant Technologies', 'Industry Tools'], modules: [], projects: [], mentors: [], faqs: [],
};

function FAQ({ faq }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-white/8 rounded-xl overflow-hidden">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-white/3 transition-colors">
        <span className="text-white font-medium text-sm">{faq.q}</span>
        {open ? <ChevronUp className="w-4 h-4 text-gray-400 flex-shrink-0" /> : <ChevronDown className="w-4 h-4 text-gray-400 flex-shrink-0" />}
      </button>
      {open && <div className="px-5 pb-5 text-gray-400 text-sm leading-relaxed border-t border-white/5 pt-4">{faq.a}</div>}
    </div>
  );
}

export default function CoursePage() {
  const { slug } = useParams();
  const course = courseData[slug] || defaultCourse;
  const [openModule, setOpenModule] = useState(null);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Header />

      {/* Sticky CTA bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#0a0a0a]/98 border-t border-white/10 py-3 px-4 md:hidden">
        <Link to="/contact" className="btn-primary w-full justify-center">Apply Now — Limited Seats →</Link>
      </div>

      {/* Hero */}
      <section className="pt-24 pb-12 bg-[#050505] border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-white text-sm mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back
          </Link>
          <div className="grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2">
              <div className="section-tag">{course.level}</div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-4 leading-tight">
                {course.emoji} {course.title}
              </h1>
              <p className="text-gray-300 text-lg mb-6">{course.tagline}</p>
              <div className="flex flex-wrap gap-6 text-sm text-gray-400 mb-6">
                <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" />{course.duration}</span>
                <span className="flex items-center gap-1.5"><Users className="w-4 h-4" />{course.students} enrolled</span>
                <span className="flex items-center gap-1.5 text-yellow-400"><Star className="w-4 h-4" fill="currentColor" />{course.rating} ({course.reviews} reviews)</span>
                <span className="flex items-center gap-1.5"><Award className="w-4 h-4" />Certificate included</span>
              </div>
              <p className="text-gray-400 leading-relaxed">{course.overview}</p>
            </div>

            {/* Sticky CTA card — desktop */}
            <div className="hidden lg:block">
              <div className="bg-[#111] border border-white/12 rounded-2xl p-6 sticky top-24">
                <div className="text-3xl mb-3">{course.emoji}</div>
                <p className="text-white font-bold text-lg mb-1">{course.title}</p>
                <p className="text-gray-500 text-sm mb-5">{course.duration} · {course.level}</p>
                <Link to="/contact" className="btn-primary w-full justify-center mb-3">Apply Now →</Link>
                <a href="#curriculum" className="btn-outline w-full justify-center text-sm">View Full Curriculum</a>
                <ul className="mt-5 space-y-2">
                  {['Live mentorship', 'Placement support', 'Certificate', 'Lifetime access'].map((f, i) => (
                    <li key={i} className="flex items-center gap-2 text-gray-400 text-xs">
                      <Check className="w-3.5 h-3.5 text-green-400" /> {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-14">

            {/* Tools */}
            <div>
              <h2 className="text-xl font-extrabold text-white mb-5 flex items-center gap-2"><Code className="w-5 h-5" /> Tools & Technologies</h2>
              <div className="flex flex-wrap gap-2">
                {course.tools.map((t, i) => (
                  <span key={i} className="px-3 py-1.5 bg-[#111] border border-white/10 rounded-lg text-gray-300 text-sm font-medium hover:border-white/30 transition-colors">{t}</span>
                ))}
              </div>
            </div>

            {/* Curriculum */}
            {course.modules.length > 0 && (
              <div id="curriculum">
                <h2 className="text-xl font-extrabold text-white mb-5 flex items-center gap-2"><BookOpen className="w-5 h-5" /> Curriculum</h2>
                <div className="space-y-3">
                  {course.modules.map((mod, i) => (
                    <div key={i} className="bg-[#111] border border-white/8 rounded-xl overflow-hidden">
                      <button
                        onClick={() => setOpenModule(openModule === i ? null : i)}
                        className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-white/3 transition-colors"
                      >
                        <div>
                          <span className="text-white font-semibold text-sm">Module {i + 1}: {mod.title}</span>
                          <span className="text-gray-500 text-xs ml-3">{mod.lessons} lessons · {mod.duration}</span>
                        </div>
                        {openModule === i ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
                      </button>
                      {openModule === i && (
                        <div className="px-5 pb-5 border-t border-white/5 pt-4">
                          <ul className="space-y-2">
                            {mod.topics.map((t, j) => (
                              <li key={j} className="flex items-center gap-2 text-gray-400 text-sm">
                                <Check className="w-3.5 h-3.5 text-green-400 flex-shrink-0" /> {t}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Projects */}
            {course.projects.length > 0 && (
              <div>
                <h2 className="text-xl font-extrabold text-white mb-5 flex items-center gap-2"><Briefcase className="w-5 h-5" /> Real-World Projects</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {course.projects.map((p, i) => (
                    <div key={i} className="bg-[#111] border border-white/8 rounded-xl p-5 hover:border-white/20 transition-colors">
                      <h4 className="text-white font-bold text-sm mb-2">{p.name}</h4>
                      <p className="text-gray-400 text-xs mb-3">{p.desc}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {p.stack.map((s, j) => <span key={j} className="text-[10px] px-2 py-0.5 bg-white/5 text-gray-400 rounded-md">{s}</span>)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Mentors */}
            {course.mentors.length > 0 && (
              <div>
                <h2 className="text-xl font-extrabold text-white mb-5 flex items-center gap-2"><Users className="w-5 h-5" /> Your Mentors</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {course.mentors.map((m, i) => (
                    <div key={i} className="flex items-center gap-4 bg-[#111] border border-white/8 rounded-xl p-5">
                      <img src={m.avatar} alt={m.name} className="w-12 h-12 rounded-full border border-white/10" />
                      <div>
                        <p className="text-white font-bold text-sm">{m.name}</p>
                        <p className="text-gray-400 text-xs">{m.role}</p>
                        <p className="text-gray-600 text-xs">{m.exp} experience</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* FAQs */}
            {course.faqs.length > 0 && (
              <div>
                <h2 className="text-xl font-extrabold text-white mb-5 flex items-center gap-2"><MessageSquare className="w-5 h-5" /> FAQs</h2>
                <div className="space-y-3">
                  {course.faqs.map((faq, i) => <FAQ key={i} faq={faq} />)}
                </div>
              </div>
            )}
          </div>

          {/* Placement Support sidebar */}
          <div className="hidden lg:block space-y-5">
            <div className="bg-[#111] border border-white/10 rounded-2xl p-6">
              <h3 className="text-white font-bold mb-4">Placement Support</h3>
              {['Dedicated placement manager', 'Mock interviews × 10', 'Resume & LinkedIn review', 'Direct recruiter connects', '400+ hiring partners', 'Lifetime job board access'].map((f, i) => (
                <div key={i} className="flex items-center gap-2.5 py-2.5 border-b border-white/5 last:border-0">
                  <Check className="w-4 h-4 text-green-400 flex-shrink-0" />
                  <span className="text-gray-300 text-sm">{f}</span>
                </div>
              ))}
            </div>
            <div className="bg-white rounded-2xl p-6 text-center">
              <p className="text-black font-black text-2xl mb-1">91%</p>
              <p className="text-black/60 text-sm mb-4">Placement rate within 3 months</p>
              <Link to="/contact" className="bg-black text-white font-bold px-6 py-3 rounded-xl hover:bg-black/80 transition-colors text-sm block">
                Apply Now →
              </Link>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
