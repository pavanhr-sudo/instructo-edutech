import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Check, ChevronDown, ChevronUp, Star, Clock, Users, Award, Briefcase,
  Code, BookOpen, MessageSquare, ArrowRight, Play, Download, Zap,
  Target, TrendingUp, Shield, Layers, Globe, GitBranch, Cpu, Database,
  BarChart2, Lightbulb, HeartHandshake, GraduationCap, Rocket, FileText,
  Linkedin, Github, Phone, Mail, ChevronRight, Building, UserCheck, Sparkles
} from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

// ── LOAD FROM ADMIN localStorage ────────────────────────────────────────
function loadProgramFromStorage(slug) {
  try {
    const subs = JSON.parse(localStorage.getItem('instructo_subcategories') || '[]');
    const cats = JSON.parse(localStorage.getItem('instructo_categories') || '[]');
    const sub = subs.find(s => {
      const s_slug = (s.name || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      return s_slug === slug;
    });
    if (!sub || !sub.tagline) return null; // not fully configured yet
    const cat = cats.find(c => c.id === sub.categoryId);
    return {
      slug,
      category: cat?.name || 'Programs',
      title: sub.name,
      tagline: sub.tagline,
      badge: sub.badge || 'Industry-Aligned Program',
      duration: sub.duration || '4–6 Months',
      batchSize: sub.batchSize || '40 Seats',
      level: sub.level || 'Beginner to Advanced',
      students: sub.students || '1,000+',
      rating: sub.rating || 4.8,
      reviews: sub.reviews || 300,
      outcomes: sub.outcomes?.length ? sub.outcomes : ['Placement support', '300+ hiring partners'],
      tools: sub.tools || [],
      phases: sub.phases || [],
      projects: sub.projects || [],
      mentors: sub.mentors || [],
      testimonials: sub.testimonials || [],
      faqs: sub.faqs || [],
      hiringCompanies: sub.hiringCompanies || [],
      certImage: sub.certImage || '',
      certTitle: sub.certTitle || 'Certificate of Excellence',
      certPartner: sub.certPartner || '',
      certPoints: sub.certPoints || [],
    };
  } catch { return null; }
}

// ── PROGRAM DATA ────────────────────────────────────────────────────────
const programData = {
  'full-stack-engineering': {
    slug: 'full-stack-engineering',
    category: 'Tech Accelerator Programs',
    title: 'Full Stack Engineering',
    tagline: 'Go from zero to full-stack developer — build real products, land real jobs.',
    badge: 'IBM & Microsoft Aligned',
    duration: '6 Months', batchSize: '40 Seats', level: 'Beginner to Advanced',
    students: '4,200+', rating: 4.9, reviews: 1240,
    outcomes: ['Average CTC 14–28 LPA', '91% placement rate', '450+ hiring partners'],
    tools: ['React', 'Node.js', 'MongoDB', 'PostgreSQL', 'Express', 'TypeScript', 'Docker', 'AWS', 'Redis', 'Git', 'GitHub', 'Next.js', 'Tailwind CSS', 'GraphQL'],
    phases: [
      { phase: '01', title: 'Foundation', duration: '3 weeks', color: 'from-blue-500/20 to-blue-600/5', topics: ['HTML5 & Semantic Web', 'CSS3, Flexbox & Grid', 'JavaScript ES6+', 'DOM & Event Handling', 'Git & Version Control'] },
      { phase: '02', title: 'Core Skills', duration: '6 weeks', color: 'from-purple-500/20 to-purple-600/5', topics: ['React & Component Architecture', 'State Management (Redux)', 'Node.js & Express', 'REST API Design', 'Authentication & JWT'] },
      { phase: '03', title: 'Advanced Concepts', duration: '5 weeks', color: 'from-orange-500/20 to-orange-600/5', topics: ['TypeScript & Type Safety', 'Next.js & SSR/SSG', 'Database Design & ORMs', 'Microservices Basics', 'WebSockets & Real-time'] },
      { phase: '04', title: 'Projects', duration: '6 weeks', color: 'from-green-500/20 to-green-600/5', topics: ['5 Production-Grade Apps', 'E-Commerce Platform', 'Real-Time Chat App', 'SaaS Dashboard', 'Portfolio Deployment'] },
      { phase: '05', title: 'Career Preparation', duration: '4 weeks', color: 'from-pink-500/20 to-pink-600/5', topics: ['Resume & LinkedIn Mastery', 'GitHub Profile Optimization', 'Mock Interviews (Tech + HR)', 'System Design Prep', 'Job Bootcamp & Referrals'] },
    ],
    projects: [
      { name: 'E-Commerce Platform', desc: 'Full-stack with payments, auth, admin panel, and product management. Deployed on AWS.', stack: ['React', 'Node.js', 'MongoDB', 'Stripe', 'AWS'], emoji: '🛒' },
      { name: 'Real-Time Chat App', desc: 'WhatsApp-style messaging with WebSockets, group rooms, and notifications.', stack: ['Socket.io', 'React', 'Express', 'Redis'], emoji: '💬' },
      { name: 'SaaS Analytics Dashboard', desc: 'Multi-tenant platform with charts, billing, team management and export.', stack: ['Next.js', 'PostgreSQL', 'Prisma', 'Stripe'], emoji: '📊' },
      { name: 'Developer Portfolio', desc: 'Your personal brand — deployed, live, and LinkedIn-linked for recruiters.', stack: ['React', 'Tailwind', 'GitHub Pages'], emoji: '🌐' },
    ],
    mentors: [
      { name: 'Rohit Verma', role: 'Senior SWE @ Google', exp: '9 years', iit: 'IIT Bombay', avatar: 'https://i.pravatar.cc/80?img=11' },
      { name: 'Meera Patel', role: 'Tech Lead @ Flipkart', exp: '7 years', iit: 'IIT Delhi', avatar: 'https://i.pravatar.cc/80?img=5' },
      { name: 'Arjun Mehta', role: 'Staff Engineer @ Amazon', exp: '11 years', iit: 'IIT Madras', avatar: 'https://i.pravatar.cc/80?img=17' },
      { name: 'Sanya Kapoor', role: 'Frontend Architect @ Microsoft', exp: '8 years', iit: 'BITS Pilani', avatar: 'https://i.pravatar.cc/80?img=9' },
    ],
    testimonials: [
      { name: 'Aarav Singh', role: 'SWE @ Google', package: '28 LPA', course: 'Full Stack Engineering', quote: "The curriculum goes deep. I built 5 real products and walked into my Google interview with confidence. The mock sessions were the real game-changer.", avatar: 'https://i.pravatar.cc/80?img=12', before: 'BCA Graduate' },
      { name: 'Priya Sharma', role: 'Full Stack Dev @ Zomato', package: '18 LPA', course: 'Full Stack Engineering', quote: "Coming from a non-CS background, I was scared. But the structured phases made everything click. Got placed in 3 months.", avatar: 'https://i.pravatar.cc/80?img=6', before: 'Commerce Graduate' },
      { name: 'Karan Nair', role: 'Backend Engineer @ Razorpay', package: '22 LPA', course: 'Full Stack Engineering', quote: "The Node.js and PostgreSQL depth here is unmatched. Projects are actually challenging — you build things you'd put on a real portfolio.", avatar: 'https://i.pravatar.cc/80?img=21', before: 'Mechanical Engineer' },
    ],
    faqs: [
      { q: 'Do I need prior coding experience?', a: 'Zero experience needed. Phase 1 starts from complete basics — HTML, CSS, and JavaScript from scratch. If you can operate a laptop, you can start.' },
      { q: 'Is placement guaranteed?', a: 'We provide dedicated placement support — mock interviews, resume reviews, direct referrals, and daily job updates. 91% of our graduates are placed within 90 days of completing the program.' },
      { q: 'Can I study while working a job?', a: 'Yes. The program is designed for 2–3 hours daily. Weekend live batch options are available. All sessions are recorded for replay within 24 hours.' },
      { q: 'What makes this different from YouTube or Udemy?', a: 'Structure, accountability, live mentors, real projects, career support, and a peer network. This is a career program — not just content.' },
      { q: 'What is the fee and are EMI options available?', a: 'Flexible payment plans and EMIs are available. Apply to speak with a counsellor who will walk you through options including income share agreements.' },
      { q: 'How are doubt sessions handled?', a: "We have a dedicated doubt support team that responds within 2 hours on weekdays. Live doubt sessions run 3× per week." },
    ],
    hiringCompanies: ['Google', 'Microsoft', 'Amazon', 'Flipkart', 'Zomato', 'Swiggy', 'Razorpay', 'CRED', 'PhonePe', 'Infosys', 'Wipro', 'TCS', 'Accenture', 'IBM', 'Capgemini', 'HCL'],
  },
  'data-science-ai': {
    slug: 'data-science-ai',
    category: 'Tech Accelerator Programs',
    title: 'Data Science & AI',
    tagline: 'Master data, machine learning, and AI — and land your first data role.',
    badge: 'IBM Certified Program',
    duration: '5 Months', batchSize: '35 Seats', level: 'Beginner to Advanced',
    students: '3,100+', rating: 4.8, reviews: 890,
    outcomes: ['Average CTC 12–24 LPA', '88% placement rate', '350+ hiring partners'],
    tools: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'TensorFlow', 'PyTorch', 'SQL', 'Tableau', 'Power BI', 'Spark', 'AWS SageMaker', 'Jupyter', 'Git', 'Docker'],
    phases: [
      { phase: '01', title: 'Foundation', duration: '2 weeks', color: 'from-blue-500/20 to-blue-600/5', topics: ['Python Basics', 'Statistics & Probability', 'SQL Fundamentals', 'Data Thinking', 'Tools Setup'] },
      { phase: '02', title: 'Core Skills', duration: '5 weeks', color: 'from-purple-500/20 to-purple-600/5', topics: ['Data Wrangling with Pandas', 'Data Visualization', 'Exploratory Data Analysis', 'Feature Engineering', 'ML Algorithms'] },
      { phase: '03', title: 'Advanced Concepts', duration: '5 weeks', color: 'from-orange-500/20 to-orange-600/5', topics: ['Deep Learning & Neural Nets', 'NLP & Text Processing', 'Computer Vision Basics', 'Time Series Analysis', 'Model Deployment'] },
      { phase: '04', title: 'Projects', duration: '5 weeks', color: 'from-green-500/20 to-green-600/5', topics: ['4 Capstone Projects', 'Kaggle Competitions', 'End-to-End ML Pipeline', 'Dashboard & Reporting', 'Research Paper Review'] },
      { phase: '05', title: 'Career Preparation', duration: '3 weeks', color: 'from-pink-500/20 to-pink-600/5', topics: ['Data Resume & LinkedIn', 'Case Study Interviews', 'Statistics Interviews', 'Job Bootcamp', 'Referral Network'] },
    ],
    projects: [
      { name: 'Churn Prediction Model', desc: 'End-to-end ML pipeline predicting customer churn with 93% accuracy. Deployed as API.', stack: ['Python', 'Scikit-learn', 'Flask', 'AWS'], emoji: '🔮' },
      { name: 'Stock Market Analyzer', desc: 'Real-time stock trend analysis with LSTM neural network and Power BI dashboard.', stack: ['Python', 'TensorFlow', 'Pandas', 'Power BI'], emoji: '📈' },
      { name: 'NLP Sentiment Engine', desc: 'Analyze customer reviews at scale using BERT-based sentiment classification.', stack: ['Python', 'HuggingFace', 'FastAPI', 'Docker'], emoji: '💬' },
      { name: 'Sales Analytics Dashboard', desc: 'Executive-level Tableau/Power BI dashboard with forecasting and KPI tracking.', stack: ['SQL', 'Tableau', 'Python', 'Snowflake'], emoji: '📊' },
    ],
    mentors: [
      { name: 'Dr. Aisha Kapoor', role: 'Data Science Lead @ Microsoft', exp: '10 years', iit: 'IIT Kharagpur (PhD)', avatar: 'https://i.pravatar.cc/80?img=3' },
      { name: 'Rahul Gupta', role: 'ML Engineer @ Google Brain', exp: '8 years', iit: 'IIT Bombay', avatar: 'https://i.pravatar.cc/80?img=22' },
      { name: 'Sneha Iyer', role: 'Senior Data Analyst @ Amazon', exp: '7 years', iit: 'NIT Trichy', avatar: 'https://i.pravatar.cc/80?img=8' },
    ],
    testimonials: [
      { name: 'Vikram Reddy', role: 'Data Scientist @ Microsoft', package: '24 LPA', course: 'Data Science & AI', quote: "I came in with just Python basics. The depth of ML theory AND practical deployment here is extraordinary. Got 3 offers.", avatar: 'https://i.pravatar.cc/80?img=15', before: 'IT Support Engineer' },
      { name: 'Ananya Pillai', role: 'ML Engineer @ Flipkart', package: '20 LPA', course: 'Data Science & AI', quote: "The NLP and deep learning modules were top-tier. The projects actually pushed me to think like a data scientist.", avatar: 'https://i.pravatar.cc/80?img=7', before: 'Statistics Graduate' },
    ],
    faqs: [
      { q: 'Do I need a math background?', a: "We cover statistics and probability from basics. A curiosity for numbers helps, but no advanced math is required to start." },
      { q: 'Is Python experience required?', a: 'No. Phase 1 starts with Python from scratch. Students from all backgrounds have successfully completed this program.' },
      { q: 'What kind of jobs can I target?', a: 'Data Analyst, Data Scientist, ML Engineer, AI Engineer, Business Intelligence Analyst, and more. Average CTC ranges from 12 to 24 LPA.' },
      { q: 'How are mock interviews conducted?', a: 'We simulate real data science interviews — SQL challenges, statistics problems, ML case studies, and take-home projects, just like top companies do.' },
    ],
    hiringCompanies: ['Microsoft', 'Google', 'Amazon', 'Flipkart', 'PhonePe', 'CRED', 'Paytm', 'Mu Sigma', 'Fractal Analytics', 'TCS', 'Wipro', 'IBM', 'Accenture', 'Deloitte', 'EY', 'KPMG'],
  },
};

// Fallback for unknown slugs
const buildFallback = (slug) => ({
  slug,
  category: 'Tech Accelerator Programs',
  title: slug.split('-').map(w => w[0]?.toUpperCase() + w.slice(1)).join(' '),
  tagline: 'A comprehensive career transformation program designed for the modern industry.',
  badge: 'Industry-Aligned Program',
  duration: '4–6 Months', batchSize: '40 Seats', level: 'Beginner to Advanced',
  students: '1,000+', rating: 4.8, reviews: 300,
  outcomes: ['Competitive CTC', 'Placement support', '300+ hiring partners'],
  tools: ['Industry Tools', 'Relevant Technologies'],
  phases: [
    { phase: '01', title: 'Foundation', duration: '2 weeks', color: 'from-blue-500/20 to-blue-600/5', topics: ['Core Concepts', 'Tooling & Setup', 'Basics'] },
    { phase: '02', title: 'Core Skills', duration: '4 weeks', color: 'from-purple-500/20 to-purple-600/5', topics: ['Key Technologies', 'Practical Skills'] },
    { phase: '03', title: 'Advanced Concepts', duration: '4 weeks', color: 'from-orange-500/20 to-orange-600/5', topics: ['Advanced Topics', 'Real-World Patterns'] },
    { phase: '04', title: 'Projects', duration: '4 weeks', color: 'from-green-500/20 to-green-600/5', topics: ['Portfolio Projects', 'Capstone Work'] },
    { phase: '05', title: 'Career Preparation', duration: '3 weeks', color: 'from-pink-500/20 to-pink-600/5', topics: ['Resume', 'Mock Interviews', 'Job Bootcamp'] },
  ],
  projects: [{ name: 'Capstone Project', desc: 'A real-world project to anchor your portfolio.', stack: ['Core Tech'], emoji: '🚀' }],
  mentors: [
    { name: 'Industry Expert', role: 'Senior Professional @ MAANG', exp: '8+ years', iit: 'IIT / IIM', avatar: 'https://i.pravatar.cc/80?img=11' },
  ],
  testimonials: [],
  faqs: [
    { q: 'Do I need prior experience?', a: 'No prior experience required. We start from the basics and take you to job-ready.' },
    { q: 'Is placement support provided?', a: 'Yes — mock interviews, resume reviews, job referrals, and daily job updates.' },
  ],
  hiringCompanies: ['Google', 'Microsoft', 'Amazon', 'Flipkart', 'IBM', 'Infosys', 'Wipro', 'TCS', 'Accenture', 'HCL'],
});

// ── REUSABLE COMPONENTS ─────────────────────────────────────────────────
function SectionTag({ children }) {
  return <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 text-gray-400 text-xs font-semibold uppercase tracking-widest px-4 py-2 rounded-full mb-4">{children}</div>;
}

function USPCard({ icon: Icon, title, desc, accent = 'text-white' }) {
  return (
    <div className="bg-[#111] border border-white/8 rounded-2xl p-5 hover:border-white/20 transition-all group">
      <div className={`w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center mb-4 ${accent} group-hover:bg-white/10 transition-colors`}>
        <Icon className="w-5 h-5" />
      </div>
      <h4 className="text-white font-bold text-sm mb-1.5 leading-snug">{title}</h4>
      <p className="text-gray-500 text-xs leading-relaxed">{desc}</p>
    </div>
  );
}

function FAQ({ faq }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`border rounded-xl overflow-hidden transition-all ${open ? 'border-white/20 bg-white/3' : 'border-white/8'}`}>
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between px-6 py-4 text-left">
        <span className="text-white font-semibold text-sm pr-4">{faq.q}</span>
        {open ? <ChevronUp className="w-4 h-4 text-gray-400 flex-shrink-0" /> : <ChevronDown className="w-4 h-4 text-gray-400 flex-shrink-0" />}
      </button>
      {open && <div className="px-6 pb-5 text-gray-400 text-sm leading-relaxed border-t border-white/5 pt-4">{faq.a}</div>}
    </div>
  );
}

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1,2,3,4,5].map(i => (
        <Star key={i} className={`w-3.5 h-3.5 ${i <= Math.round(rating) ? 'text-yellow-400' : 'text-gray-700'}`} fill={i <= Math.round(rating) ? 'currentColor' : 'none'} />
      ))}
    </div>
  );
}

// ── STICKY ENROLL BAR ───────────────────────────────────────────────────
function StickyBar({ title }) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#0d0d0d]/95 backdrop-blur-md border-t border-white/10 py-3 px-4 md:hidden">
      <div className="flex items-center justify-between gap-3 max-w-md mx-auto">
        <p className="text-white font-bold text-sm truncate">{title}</p>
        <Link to="/contact" className="flex-shrink-0 bg-white text-black text-xs font-black px-5 py-2.5 rounded-xl hover:bg-gray-100 transition-colors">
          Enroll Now →
        </Link>
      </div>
    </div>
  );
}

// ── MAIN PAGE ───────────────────────────────────────────────────────────
export default function CourseDetailPage() {
  const { slug } = useParams();
  const program = loadProgramFromStorage(slug) || programData[slug] || buildFallback(slug);

  const USPs = [
    { icon: Award, title: 'IBM & Microsoft Aligned', desc: 'Industry-recognized curriculum co-designed with top tech companies.', accent: 'text-blue-400' },
    { icon: Layers, title: 'Basics to Advanced', desc: 'Zero prior experience? Perfect. We build from ground up.', accent: 'text-purple-400' },
    { icon: Check, title: 'No Experience Required', desc: 'Open to freshers, graduates, and career changers from any background.', accent: 'text-green-400' },
    { icon: Target, title: 'Structured Learning Framework', desc: 'Learn → Practice → Build → Prepare → Get Hired. No fluff, no filler.', accent: 'text-orange-400' },
    { icon: Play, title: 'Live + Recorded Sessions', desc: 'Attend live or rewatch within 24 hours. Learn at your own rhythm.', accent: 'text-pink-400' },
    { icon: FileText, title: 'Weekly Assignments', desc: 'Reinforced learning with weekly tasks reviewed by mentors.', accent: 'text-yellow-400' },
    { icon: Zap, title: 'Fast Doubt Resolution', desc: 'Doubt answered within 2 hours. Live doubt sessions 3× per week.', accent: 'text-cyan-400' },
    { icon: GraduationCap, title: 'IIT, IIM & MAANG Mentors', desc: 'Learn directly from professionals at Google, Amazon, Microsoft and more.', accent: 'text-indigo-400' },
    { icon: Code, title: 'Real-World Projects', desc: 'Build 4–5 production-grade projects you can show recruiters.', accent: 'text-teal-400' },
    { icon: GitBranch, title: 'Portfolio & GitHub', desc: 'Your GitHub will speak louder than your resume. We build it together.', accent: 'text-green-400' },
    { icon: Linkedin, title: 'Resume & LinkedIn Optimization', desc: 'Crafted by HR insiders to pass ATS filters and impress recruiters.', accent: 'text-blue-400' },
    { icon: UserCheck, title: 'Mock Interviews', desc: 'Simulated tech + HR rounds with real feedback from industry veterans.', accent: 'text-purple-400' },
    { icon: Rocket, title: 'Job Bootcamp', desc: '1-week intensive job prep: applications, referrals, and strategy.', accent: 'text-orange-400' },
    { icon: Sparkles, title: 'Expert Profile Reviews', desc: 'Your resume, LinkedIn, and portfolio reviewed before every application.', accent: 'text-pink-400' },
    { icon: HeartHandshake, title: 'Soft Skills & Personality', desc: 'Communication, leadership, and professional presence — the complete package.', accent: 'text-yellow-400' },
    { icon: Briefcase, title: 'Dedicated Placement Support', desc: 'A team solely focused on getting you placed — mock rounds, referrals, cold outreach.', accent: 'text-cyan-400' },
    { icon: TrendingUp, title: 'Daily Job Updates', desc: 'Fresh openings from 450+ hiring partners sent daily to your dashboard.', accent: 'text-green-400' },
    { icon: Shield, title: 'Professional Certification', desc: 'Joint certification from Instructo Edutech + industry partner on completion.', accent: 'text-indigo-400' },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Header />
      <StickyBar title={program.title} />

      {/* ── 1. HERO ─────────────────────────────────────────────────── */}
      <section className="pt-24 sm:pt-28 pb-14 sm:pb-20 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-white/3 rounded-full blur-[120px]" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left: content */}
            <div>
              <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-4 sm:mb-5">
                <span className="bg-white/8 border border-white/15 text-gray-300 text-[10px] sm:text-xs font-bold uppercase tracking-widest px-3 sm:px-4 py-1.5 rounded-full">{program.category}</span>
                <span className="bg-blue-500/15 border border-blue-500/30 text-blue-300 text-[10px] sm:text-xs font-bold px-3 sm:px-4 py-1.5 rounded-full">{program.badge}</span>
              </div>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.05] text-white mb-4 sm:mb-5">
                {program.title}
              </h1>
              <p className="text-gray-300 text-base sm:text-lg leading-relaxed mb-6 sm:mb-8 max-w-lg">{program.tagline}</p>

              <div className="space-y-2 sm:space-y-2.5 mb-6 sm:mb-8">
                {[
                  'No prior experience required — start from zero',
                  'Dedicated placement support with 450+ hiring partners',
                  'Live mentorship from IIT/IIM & MAANG professionals',
                ].map((h, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-green-500/15 rounded-full flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 text-green-400" />
                    </div>
                    <p className="text-gray-300 text-sm">{h}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-3 mb-6 sm:mb-8">
                <Link to="/contact" className="btn-primary text-sm px-6 py-3 flex items-center justify-center gap-2">
                  Enroll Now <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/contact" className="flex items-center justify-center gap-2 bg-white/5 border border-white/15 text-white text-sm font-bold px-6 py-3 rounded-xl hover:bg-white/10 hover:border-white/30 transition-all">
                  <Download className="w-4 h-4" /> Download Brochure
                </Link>
              </div>

              <div className="flex flex-wrap gap-2 sm:gap-4">
                <div className="flex items-center gap-2 bg-white/5 rounded-xl px-3 sm:px-4 py-2.5 border border-white/8">
                  <StarRating rating={program.rating} />
                  <span className="text-white font-bold text-sm">{program.rating}</span>
                  <span className="text-gray-500 text-xs hidden sm:inline">({program.reviews} reviews)</span>
                </div>
                <div className="flex items-center gap-2 bg-white/5 rounded-xl px-3 sm:px-4 py-2.5 border border-white/8">
                  <Users className="w-4 h-4 text-blue-400" />
                  <span className="text-white text-sm font-semibold">{program.students} enrolled</span>
                </div>
                <div className="flex items-center gap-2 bg-white/5 rounded-xl px-3 sm:px-4 py-2.5 border border-white/8">
                  <Award className="w-4 h-4 text-yellow-400" />
                  <span className="text-white text-sm font-semibold">Certified</span>
                </div>
              </div>
            </div>

            {/* Right: stat card */}
            <div className="lg:pl-8 mt-6 lg:mt-0">
              <div className="bg-[#111] border border-white/10 rounded-3xl p-5 sm:p-8 shadow-2xl">
                <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-5 sm:mb-6">
                  {[
                    { label: 'Duration', val: program.duration, icon: <Clock className="w-4 h-4 text-blue-400" /> },
                    { label: 'Batch Size', val: program.batchSize, icon: <Users className="w-4 h-4 text-purple-400" /> },
                    { label: 'Level', val: program.level, icon: <Layers className="w-4 h-4 text-orange-400" /> },
                    { label: 'Format', val: 'Live + Recorded', icon: <Play className="w-4 h-4 text-green-400" /> },
                  ].map((s, i) => (
                    <div key={i} className="bg-white/4 rounded-xl p-3 sm:p-4">
                      <div className="flex items-center gap-2 mb-1.5">{s.icon}<p className="text-gray-500 text-xs">{s.label}</p></div>
                      <p className="text-white font-bold text-xs sm:text-sm">{s.val}</p>
                    </div>
                  ))}
                </div>
                <div className="space-y-2.5 mb-5 sm:mb-6">
                  {program.outcomes.map((o, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-5 h-5 bg-green-500/15 rounded-full flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 text-green-400" />
                      </div>
                      <p className="text-gray-200 text-sm font-medium">{o}</p>
                    </div>
                  ))}
                </div>
                <Link to="/contact" className="btn-primary w-full justify-center text-sm py-3.5 block text-center font-bold">
                  Apply Now — Free Counselling →
                </Link>
                <p className="text-gray-600 text-xs text-center mt-3">No commitment needed. Speak with a counsellor first.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. PROGRAM OVERVIEW ────────────────────────────────────── */}
      <section className="py-16 bg-[#060606] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionTag>Program Overview</SectionTag>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-5">
                This is a career program,<br />not just a course.
              </h2>
              <p className="text-gray-400 leading-relaxed mb-6">
                Most courses give you videos and leave you to figure out the rest. This program is built differently — it's a complete career transformation system with structured phases, live mentorship, real projects, and a dedicated placement team.
              </p>
              <div className="bg-[#111] border border-white/8 rounded-2xl p-6 mb-6">
                <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-4">Our Philosophy</p>
                <div className="flex items-center gap-2 flex-wrap">
                  {['Learn', 'Practice', 'Build Portfolio', 'Prepare', 'Get Hired'].map((s, i, arr) => (
                    <div key={s} className="flex items-center gap-2">
                      <span className="bg-white text-black text-xs font-black px-3 py-1.5 rounded-lg">{s}</span>
                      {i < arr.length - 1 && <ArrowRight className="w-3 h-3 text-gray-600" />}
                    </div>
                  ))}
                </div>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                From complete beginner to job-ready professional — every phase is designed with one goal: getting you hired at your dream company with a salary you deserve.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { val: program.students, label: 'Students Enrolled', color: 'text-blue-400' },
                { val: program.rating + '/5', label: 'Average Rating', color: 'text-yellow-400' },
                { val: '450+', label: 'Hiring Partners', color: 'text-green-400' },
                { val: '90 Days', label: 'Avg. Time to Placement', color: 'text-purple-400' },
              ].map((s, i) => (
                <div key={i} className="bg-[#111] border border-white/8 rounded-2xl p-6 text-center">
                  <p className={`text-3xl font-black mb-1 ${s.color}`}>{s.val}</p>
                  <p className="text-gray-500 text-xs">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. WHY THIS PROGRAM ─────────────────────────────────────── */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <SectionTag>The Problem & Solution</SectionTag>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Why most learners fail — and how we fix it</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: BarChart2, title: 'Massive Industry Demand', desc: 'The tech industry is adding 500,000+ roles annually — yet 80% of graduates lack the practical skills employers need.', color: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/20' },
              { icon: Lightbulb, title: 'Traditional Learning Fails', desc: 'Degree courses are 3–5 years outdated. YouTube is scattered. Bootcamps lack structure. The result? Unemployable graduates.', color: 'text-red-400', bg: 'bg-red-500/10 border-red-500/20' },
              { icon: Rocket, title: 'Our Solution Works', desc: 'Live mentorship + real projects + structured phases + placement support = 91% placement in 90 days. This is how it should be done.', color: 'text-green-400', bg: 'bg-green-500/10 border-green-500/20' },
            ].map((c, i) => (
              <div key={i} className={`bg-[#111] border rounded-2xl p-7 ${c.bg}`}>
                <c.icon className={`w-8 h-8 ${c.color} mb-5`} />
                <h3 className="text-white font-bold text-lg mb-3">{c.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. KEY USPs ─────────────────────────────────────────────── */}
      <section className="py-16 bg-[#060606] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <SectionTag>What You Get</SectionTag>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Everything you need to get hired</h2>
            <p className="text-gray-500 mt-3 max-w-xl mx-auto text-sm">18 features built into one program — from day one to offer letter.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
            {USPs.map((u, i) => (
              <USPCard key={i} {...u} />
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. CURRICULUM / ROADMAP ─────────────────────────────────── */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-12">
            <SectionTag>Curriculum</SectionTag>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Your {program.duration} roadmap</h2>
          </div>
          <div className="space-y-3 sm:space-y-4">
            {program.phases.map((p, i) => (
              <div key={i} className={`bg-gradient-to-r ${p.color} border border-white/8 rounded-2xl p-4 sm:p-6 hover:border-white/20 transition-all`}>
                <div className="flex items-start gap-3 sm:gap-5">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-black text-xs sm:text-sm">{p.phase}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 sm:gap-3 flex-wrap mb-2 sm:mb-3">
                      <h3 className="text-white font-extrabold text-base sm:text-lg">{p.title}</h3>
                      <span className="text-gray-400 text-xs border border-white/10 bg-white/5 px-2.5 sm:px-3 py-1 rounded-full">{p.duration}</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {p.topics.map((t, j) => (
                        <span key={j} className="flex items-center gap-1.5 text-gray-300 text-xs bg-white/5 border border-white/8 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg">
                          <Check className="w-3 h-3 text-green-400 flex-shrink-0" />{t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="hidden sm:flex items-center justify-center w-20 text-right flex-shrink-0">
                    <div className="text-right">
                      <p className="text-white font-black text-2xl">{i + 1}</p>
                      <p className="text-gray-600 text-xs">of {program.phases.length}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. TOOLS & TECHNOLOGIES ─────────────────────────────────── */}
      <section className="py-16 bg-[#060606] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <SectionTag>Tools & Technologies</SectionTag>
            <h2 className="text-3xl font-extrabold tracking-tight">Skills that companies are hiring for</h2>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {program.tools.map((tool, i) => (
              <div key={i} className="flex items-center gap-2 bg-[#111] border border-white/8 rounded-xl px-5 py-3 hover:border-white/25 hover:bg-white/5 transition-all group">
                <Code className="w-3.5 h-3.5 text-gray-500 group-hover:text-white transition-colors" />
                <span className="text-white font-semibold text-sm">{tool}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 7. REAL-WORLD PROJECTS ──────────────────────────────────── */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <SectionTag>Projects</SectionTag>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Portfolio-worthy projects you'll build</h2>
            <p className="text-gray-500 mt-3 max-w-lg mx-auto text-sm">Real companies. Real problems. Real code. Your GitHub will impress any recruiter.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {program.projects.map((p, i) => (
              <div key={i} className="bg-[#111] border border-white/8 rounded-2xl p-6 hover:border-white/20 transition-all group flex flex-col">
                <span className="text-4xl mb-4">{p.emoji}</span>
                <h3 className="text-white font-bold text-base mb-2">{p.name}</h3>
                <p className="text-gray-500 text-sm leading-relaxed flex-1 mb-4">{p.desc}</p>
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/5">
                  {p.stack.map((s, j) => (
                    <span key={j} className="text-[10px] font-bold bg-white/5 border border-white/10 text-gray-400 px-2.5 py-1 rounded-lg">{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 sm:mt-8 flex justify-center px-4">
            <div className="flex items-start sm:items-center gap-3 bg-[#111] border border-white/10 rounded-2xl px-5 sm:px-6 py-4 max-w-2xl w-full">
              <GitBranch className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5 sm:mt-0" />
              <p className="text-gray-300 text-sm">All projects are <span className="text-white font-bold">deployed live</span> and pushed to your <span className="text-white font-bold">GitHub profile</span> — ready for recruiters.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 8. CAREER TRANSFORMATION ────────────────────────────────── */}
      <section className="py-16 bg-[#060606] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <SectionTag>Career Transformation</SectionTag>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">We don't just teach — we transform careers</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: FileText, title: 'Resume Building', desc: 'ATS-optimised resumes crafted by HR insiders that pass filters and get interviews.', color: 'text-blue-400' },
              { icon: Linkedin, title: 'LinkedIn Optimization', desc: 'Profile rewritten to attract recruiters. Headline, About, Skills, and featured projects.', color: 'text-sky-400' },
              { icon: Github, title: 'GitHub Development', desc: 'Active commit history, README mastery, and pinned projects that show your skills.', color: 'text-purple-400' },
              { icon: HeartHandshake, title: 'Soft Skills & Personality', desc: 'Communication, leadership presence, professional etiquette — the complete you.', color: 'text-pink-400' },
            ].map((c, i) => (
              <div key={i} className="bg-[#111] border border-white/8 rounded-2xl p-6 hover:border-white/20 transition-all">
                <c.icon className={`w-8 h-8 ${c.color} mb-4`} />
                <h3 className="text-white font-bold mb-2">{c.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 9. PLACEMENT ECOSYSTEM ──────────────────────────────────── */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionTag>Placement Ecosystem</SectionTag>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-5">450+ companies actively hire our graduates</h2>
              <div className="space-y-4 mb-8">
                {[
                  { icon: Building, title: '450+ Hiring Partners', desc: 'From MAANG to funded startups — we have active hiring relationships across the tech ecosystem.' },
                  { icon: Users, title: 'Dedicated Placement Team', desc: 'A full-time team that works only on getting you placed. Mock rounds, referrals, cold outreach.' },
                  { icon: TrendingUp, title: 'Daily Job Updates', desc: 'Fresh openings from our partner companies land in your inbox every morning.' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4 bg-[#111] border border-white/8 rounded-xl p-5 hover:border-white/15 transition-colors">
                    <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-5 h-5 text-gray-300" />
                    </div>
                    <div>
                      <p className="text-white font-bold text-sm mb-1">{item.title}</p>
                      <p className="text-gray-500 text-xs leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div className="bg-[#111] border border-white/8 rounded-2xl p-7">
                <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-5">Hiring Companies (Sample)</p>
                <div className="flex flex-wrap gap-2">
                  {program.hiringCompanies.map((c, i) => (
                    <span key={i} className="bg-white/5 border border-white/10 text-gray-300 text-xs font-semibold px-4 py-2 rounded-xl hover:bg-white/10 transition-colors">
                      {c}
                    </span>
                  ))}
                </div>
                <div className="mt-6 pt-5 border-t border-white/5 grid grid-cols-3 gap-2 sm:gap-4 text-center">
                  {[{val:'91%',label:'Placement Rate'},{val:'₹14L',label:'Avg. CTC'},{val:'90 Days',label:'Avg. Time'}].map((s,i) => (
                    <div key={i}><p className="text-white font-black text-lg sm:text-xl mb-0.5">{s.val}</p><p className="text-gray-600 text-[10px] sm:text-xs">{s.label}</p></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 10. MOCK INTERVIEWS & JOB BOOTCAMP ──────────────────────── */}
      <section className="py-16 bg-[#060606] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <SectionTag>Interview Preparation</SectionTag>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">We simulate the real hiring process</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { icon: MessageSquare, title: 'Technical Mock Rounds', desc: 'Live coding interviews, system design challenges, and data structure problems — exactly how top companies screen.', tag: '3 rounds', color: 'text-blue-400' },
              { icon: UserCheck, title: 'HR Interview Prep', desc: 'Behavioral questions, salary negotiation, and soft skills training with professional HR coaches.', tag: '2 rounds', color: 'text-purple-400' },
              { icon: Rocket, title: '1-Week Job Bootcamp', desc: 'Intensive final week: bulk applications, company research, cold outreach templates, and live referral calls.', tag: 'Final week', color: 'text-orange-400' },
              { icon: FileText, title: 'Take-Home Assignments', desc: "Practice the real take-home projects companies send. Get feedback before you submit the real thing.", tag: '5 projects', color: 'text-green-400' },
              { icon: BarChart2, title: 'Performance Analytics', desc: 'Track your readiness score across coding, communication, and domain knowledge week by week.', tag: 'Weekly', color: 'text-yellow-400' },
              { icon: Award, title: 'Referral Network', desc: 'Direct connections to hiring managers at 450+ companies. Your application goes to the top of the stack.', tag: '450+ companies', color: 'text-pink-400' },
            ].map((c, i) => (
              <div key={i} className="bg-[#111] border border-white/8 rounded-2xl p-6 hover:border-white/20 transition-all">
                <div className="flex items-start justify-between mb-4">
                  <c.icon className={`w-7 h-7 ${c.color}`} />
                  <span className="text-[10px] font-black uppercase tracking-wider bg-white/5 border border-white/10 text-gray-400 px-2.5 py-1 rounded-full">{c.tag}</span>
                </div>
                <h3 className="text-white font-bold mb-2">{c.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 11. MENTORS ─────────────────────────────────────────────── */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <SectionTag>Mentors & Faculty</SectionTag>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Learn from people who've done it</h2>
            <p className="text-gray-500 mt-3 max-w-xl mx-auto text-sm">IIT & IIM graduates. MAANG professionals. Industry veterans with real hiring experience.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {program.mentors.map((m, i) => (
              <div key={i} className="bg-[#111] border border-white/8 rounded-2xl p-5 sm:p-6 text-center hover:border-white/20 transition-all group">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-white/10 object-cover mx-auto mb-4 group-hover:border-white/30 transition-colors overflow-hidden bg-white/10 flex items-center justify-center">
                  {m.avatar
                    ? <img src={m.avatar} alt={m.name} className="w-full h-full object-cover" onError={e=>{e.target.style.display='none';}} />
                    : <span className="text-white font-black text-xl">{m.name?.[0]}</span>
                  }
                </div>
                <p className="text-white font-bold text-sm mb-1">{m.name}</p>
                <p className="text-gray-400 text-xs mb-2 leading-snug">{m.role}</p>
                <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2">
                  {m.iit && <span className="text-[10px] bg-blue-500/10 border border-blue-500/20 text-blue-400 px-2 sm:px-2.5 py-1 rounded-full font-bold">{m.iit}</span>}
                  {m.exp && <span className="text-[10px] bg-white/5 border border-white/10 text-gray-400 px-2 sm:px-2.5 py-1 rounded-full">{m.exp}</span>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 12. WHO IS THIS FOR ──────────────────────────────────────── */}
      <section className="py-16 bg-[#060606] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <SectionTag>Who Is This For</SectionTag>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Built for every kind of learner</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: GraduationCap, title: 'College Students', desc: 'Get ahead of your classmates. Build real projects and land a job before graduation.', emoji: '🎓', points: ['Build portfolio while studying', 'Internship-ready in 3 months', 'Referrals to top companies'] },
              { icon: Briefcase, title: 'Fresh Graduates', desc: 'No experience? No problem. Bridge the gap between your degree and your first tech job.', emoji: '💼', points: ['Structured entry path', '91% placement track record', 'Industry-aligned skills'] },
              { icon: TrendingUp, title: 'Career Switchers', desc: 'From any industry to tech. Thousands of non-CS backgrounds have made this transition.', emoji: '🔄', points: ['Non-CS background welcome', 'Fast-tracked learning path', 'Role-specific preparation'] },
              { icon: Users, title: 'Working Professionals', desc: 'Upskill without quitting your job. Weekend batches. Self-paced recordings. Flexible schedule.', emoji: '👨‍💻', points: ['Weekend live batches', 'Self-paced recordings', 'Salary increment support'] },
            ].map((c, i) => (
              <div key={i} className="bg-[#111] border border-white/8 rounded-2xl p-6 hover:border-white/20 transition-all">
                <span className="text-4xl mb-4 block">{c.emoji}</span>
                <h3 className="text-white font-bold text-base mb-2">{c.title}</h3>
                <p className="text-gray-500 text-sm mb-4 leading-relaxed">{c.desc}</p>
                <div className="space-y-2 pt-4 border-t border-white/5">
                  {c.points.map((p, j) => (
                    <div key={j} className="flex items-center gap-2">
                      <Check className="w-3 h-3 text-green-400 flex-shrink-0" />
                      <span className="text-gray-400 text-xs">{p}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 13. TESTIMONIALS ────────────────────────────────────────── */}
      {program.testimonials.length > 0 && (
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <SectionTag>Success Stories</SectionTag>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Real students. Real transformations.</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {program.testimonials.map((t, i) => (
                <div key={i} className="bg-[#111] border border-white/8 rounded-2xl p-5 sm:p-7 flex flex-col gap-4 sm:gap-5 hover:border-white/20 transition-all">
                  <div className="flex items-start justify-between">
                    <StarRating rating={5} />
                    {t.package && <span className="text-[10px] font-black uppercase tracking-wider bg-green-500/10 border border-green-500/20 text-green-400 px-2.5 py-1 rounded-full">
                      {t.package}
                    </span>}
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed flex-1 italic">"{t.quote}"</p>
                  <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-white/10 object-cover overflow-hidden bg-white/10 flex items-center justify-center flex-shrink-0">
                      {t.avatar
                        ? <img src={t.avatar} alt={t.name} className="w-full h-full object-cover" onError={e=>{e.target.style.display='none';}} />
                        : <span className="text-white font-bold text-sm">{t.name?.[0]}</span>
                      }
                    </div>
                    <div className="min-w-0">
                      <p className="text-white font-bold text-sm truncate">{t.name}</p>
                      <p className="text-gray-500 text-xs truncate">{t.role}</p>
                      {t.before && <p className="text-gray-700 text-[10px] mt-0.5">Previously: {t.before}</p>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── 14. CERTIFICATION ───────────────────────────────────────── */}
      <section className="py-12 sm:py-16 bg-[#060606] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-center">
            <div>
              <SectionTag>Certification</SectionTag>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-5">A certification that means something</h2>
              <p className="text-gray-400 leading-relaxed mb-6">
                Our joint certification is co-branded with industry partners and recognized by 450+ hiring companies. It validates not just your knowledge — but your ability to build and ship real products.
              </p>
              <div className="space-y-3">
                {(program.certPoints?.length
                  ? program.certPoints
                  : ['Instructo Edutech × IBM co-certified', 'Recognized by 450+ hiring companies', 'LinkedIn-shareable digital badge', 'Verifiable credential with QR code', 'Highlights skills, projects, and GPA']
                ).map((p, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-yellow-400/15 rounded-full flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 text-yellow-400" />
                    </div>
                    <p className="text-gray-300 text-sm">{p}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex justify-center">
              {program.certImage ? (
                /* ── Custom uploaded certificate image ── */
                <div className="relative w-full max-w-sm">
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-yellow-400 text-black text-xs font-black px-4 py-1.5 rounded-full whitespace-nowrap z-10">
                    {program.certTitle || 'Certificate of Excellence'}
                  </div>
                  <div className="bg-[#111] border-2 border-yellow-400/40 rounded-3xl p-3 shadow-2xl shadow-yellow-400/5">
                    <img
                      src={program.certImage}
                      alt="Certificate"
                      className="w-full rounded-2xl object-contain max-h-72"
                    />
                    {program.certPartner && (
                      <p className="text-center text-blue-400 font-bold text-sm mt-3 pb-1">{program.certPartner}</p>
                    )}
                  </div>
                </div>
              ) : (
                /* ── Default placeholder certificate card ── */
                <div className="bg-[#111] border-2 border-yellow-400/30 rounded-3xl p-10 text-center max-w-sm w-full relative">
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-yellow-400 text-black text-xs font-black px-4 py-1.5 rounded-full">
                    {program.certTitle || 'Certificate of Excellence'}
                  </div>
                  <Award className="w-20 h-20 text-yellow-400 mx-auto mb-5" />
                  <p className="text-white font-black text-xl mb-1">Instructo Edutech</p>
                  <p className="text-gray-500 text-sm mb-3">×</p>
                  <p className="text-blue-400 font-bold text-lg mb-5">{program.certPartner || program.badge || 'IBM Certified Program'}</p>
                  <p className="text-gray-500 text-xs italic">This certifies successful completion of the<br />{program.title} program</p>
                  <div className="mt-6 pt-5 border-t border-white/8 grid grid-cols-3 gap-3 text-center">
                    {['Skills Verified','Projects Built','Placement Ready'].map((l,i) => (
                      <div key={i}><Check className="w-4 h-4 text-green-400 mx-auto mb-1" /><p className="text-gray-500 text-[10px]">{l}</p></div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── 15. FAQs ────────────────────────────────────────────────── */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <SectionTag>FAQs</SectionTag>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Common questions, honest answers</h2>
          </div>
          <div className="space-y-3">
            {program.faqs.map((faq, i) => <FAQ key={i} faq={faq} />)}
          </div>
        </div>
      </section>

      {/* ── 16. FINAL CTA ───────────────────────────────────────────── */}
      <section className="py-20 bg-[#060606] border-t border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-white/3 rounded-full blur-[100px]" />
        </div>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <div className="text-5xl mb-6">🚀</div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight mb-5">
            Start Your Career<br />Transformation Today
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed mb-8 max-w-xl mx-auto">
            Join {program.students} students who chose to invest in themselves. The next batch fills up fast — apply today to secure your seat.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
            <Link to="/contact" className="btn-primary text-base px-8 py-4 flex items-center gap-2">
              Enroll Now — Claim Your Seat <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/contact" className="flex items-center gap-2 bg-white/5 border border-white/15 text-white text-base font-bold px-8 py-4 rounded-xl hover:bg-white/10 hover:border-white/30 transition-all">
              <Phone className="w-4 h-4" /> Talk to a Counsellor
            </Link>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-5 text-gray-600 text-xs">
            {['No commitment to apply', 'Free career counselling', 'Flexible payment plans'].map((t, i) => (
              <span key={i} className="flex items-center gap-1.5"><Check className="w-3 h-3 text-green-500" />{t}</span>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
