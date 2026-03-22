import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard, Users, MessageSquare, Settings, LogOut,
  Plus, Edit2, Trash2, Eye, Search, X, Check, Menu,
  TrendingUp, Star, Phone, Mail, Image, Globe, Lock,
  Building2, Video, FolderOpen, Instagram, Twitter, Linkedin, Youtube,
  KeyRound, Layers, Wifi, MapPin, ChevronRight, ChevronDown,
  Download, Upload, Cloud, CloudOff, BookOpen, FileText
} from 'lucide-react';
import { syncCollection, loadCachedCollection, CATS_COL, SUBS_COL } from '../firebase';

// ── auth helpers ───────────────────────────────────────────────────────
const CREDS_KEY = 'instructo_admin_creds';
const getCreds = () => {
  try { return JSON.parse(localStorage.getItem(CREDS_KEY)) || { username: 'instructo', password: 'Instructo@1' }; }
  catch { return { username: 'instructo', password: 'Instructo@1' }; }
};

// ── initial data ───────────────────────────────────────────────────────
const initTestimonials = [
  { id: 1, name: 'Rahul Sharma', role: 'SWE @ Google', course: 'Full Stack Development', quote: "Instructo's mentorship and real projects gave me everything I needed.", rating: 5, package: '24 LPA', avatar: 'https://i.pravatar.cc/80?img=11', active: true },
  { id: 2, name: 'Priya Nair', role: 'Data Scientist @ Microsoft', course: 'Data Science & AI', quote: "Real datasets, real mentors, real jobs. The bootcamp kept me disciplined.", rating: 5, package: '22 LPA', avatar: 'https://i.pravatar.cc/80?img=5', active: true },
  { id: 3, name: 'Arjun Mehta', role: 'DevOps Engineer @ Amazon', course: 'Cloud & DevOps', quote: "From zero AWS knowledge to AWS certified in 5 months. World-class instructors.", rating: 5, package: '20 LPA', avatar: 'https://i.pravatar.cc/80?img=17', active: true },
];

const initWebinars = [
  { id: 1, title: 'How to Land Your First Tech Job in 2026', date: '2026-03-28', time: '7:00 PM IST', host: 'Rohit Verma', seats: 47, active: true },
  { id: 2, title: 'Full Stack in 2026: What to Learn First', date: '2026-04-02', time: '6:30 PM IST', host: 'Meera Patel', seats: 82, active: true },
  { id: 3, title: 'AI & Data Science Career Roadmap', date: '2026-04-07', time: '7:00 PM IST', host: 'Dr. Aisha Kapoor', seats: 63, active: false },
];

const initLogos = [
  { id: 1, name: 'Google', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg', active: true },
  { id: 2, name: 'Microsoft', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg', active: true },
  { id: 3, name: 'Amazon', logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg', active: true },
  { id: 4, name: 'Meta', logo: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/Meta_Platforms_Inc._logo.svg', active: true },
  { id: 5, name: 'IBM', logo: 'https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg', active: true },
  { id: 6, name: 'Flipkart', logo: 'https://upload.wikimedia.org/wikipedia/en/1/1b/Flipkart_logo.svg', active: true },
  { id: 7, name: 'Infosys', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/95/Infosys_logo.svg', active: true },
  { id: 8, name: 'Wipro', logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a0/Wipro_Primary_Logo_Color_RGB.svg', active: true },
];

const initCategories = [
  { id: 1, name: 'Full Stack', active: true },
  { id: 2, name: 'Data Science', active: true },
  { id: 3, name: 'AI/ML', active: true },
  { id: 4, name: 'Cloud & DevOps', active: true },
  { id: 5, name: 'Security', active: true },
];

const SUBCATS_KEY = 'instructo_subcategories';
const initSubCategories = [
  { id: 1, categoryId: 1, name: 'MERN Stack', active: true },
  { id: 2, categoryId: 1, name: 'Next.js', active: true },
  { id: 3, categoryId: 1, name: 'React + Node', active: true },
  { id: 4, categoryId: 2, name: 'Python Basics', active: true },
  { id: 5, categoryId: 2, name: 'Machine Learning', active: true },
  { id: 6, categoryId: 3, name: 'Generative AI', active: true },
  { id: 7, categoryId: 3, name: 'LangChain', active: true },
  { id: 8, categoryId: 4, name: 'AWS', active: true },
  { id: 9, categoryId: 4, name: 'Docker', active: true },
  { id: 10, categoryId: 5, name: 'Ethical Hacking', active: true },
];

const initSettings = {
  phone: '+91 80000 12345',
  email: 'hello@instructo.in',
  address: 'Koramangala, Bangalore — 560034',
  social: { twitter: '#', linkedin: '#', instagram: '#', youtube: '#' },
};

// ── localStorage helpers (kept as offline cache) ───────────────────────
const CATS_KEY = 'instructo_categories';
const loadFromStorage = (key, fallback) => {
  try { const v = JSON.parse(localStorage.getItem(key)); return v && v.length ? v : fallback; }
  catch { return fallback; }
};
// Still used by export/import and non-Firestore keys
const saveToStorage = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    window.dispatchEvent(new CustomEvent('instructo:data', { detail: { key } }));
  } catch {}
};

// ── small reusables ────────────────────────────────────────────────────
function Badge({ text, color = 'default' }) {
  const s = { default: 'bg-white/5 text-gray-400 border-white/10', green: 'bg-green-500/10 text-green-400 border-green-500/20', red: 'bg-red-500/10 text-red-400 border-red-500/20', blue: 'bg-blue-500/10 text-blue-400 border-blue-500/20', yellow: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20', purple: 'bg-purple-500/10 text-purple-400 border-purple-500/20' };
  return <span className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full border ${s[color] || s.default}`}>{text}</span>;
}

function TInput({ value, onChange, placeholder, type = 'text', rows }) {
  const cls = "w-full bg-[#0a0a0a] border border-white/12 rounded-xl px-4 py-2.5 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-white/40";
  return rows
    ? <textarea rows={rows} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} className={cls + ' resize-none'} />
    : <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} className={cls} />;
}

function FL({ label, children }) {
  return <div><label className="text-gray-400 text-xs font-medium mb-1.5 block">{label}</label>{children}</div>;
}

function ImagePicker({ value, onChange }) {
  const ref = useRef();
  return (
    <div className="flex items-center gap-4">
      <div className="w-16 h-16 rounded-xl bg-[#0a0a0a] border border-white/12 overflow-hidden flex items-center justify-center flex-shrink-0">
        {value ? <img src={value} alt="" className="w-full h-full object-cover" /> : <Image className="w-6 h-6 text-gray-600" />}
      </div>
      <div className="space-y-1.5">
        <button type="button" onClick={() => ref.current?.click()} className="text-xs bg-white/8 hover:bg-white/15 text-gray-300 px-3 py-1.5 rounded-lg border border-white/10 transition-colors block">Upload photo</button>
        {value && <button type="button" onClick={() => onChange('')} className="text-xs text-red-400 hover:text-red-300 transition-colors block">Remove</button>}
        <input ref={ref} type="file" accept="image/*" className="hidden" onChange={e => {
          const file = e.target.files?.[0]; if (!file) return;
          const reader = new FileReader();
          reader.onload = ev => onChange(ev.target.result);
          reader.readAsDataURL(file);
        }} />
      </div>
    </div>
  );
}

function ModalWrap({ title, onClose, children, wide, wider }) {
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/80 backdrop-blur-sm px-4 py-8 overflow-y-auto" onClick={onClose}>
      <div className={`bg-[#111] border border-white/12 rounded-2xl p-7 ${wider ? 'max-w-4xl' : wide ? 'max-w-2xl' : 'max-w-lg'} w-full mt-auto mb-auto`} onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-lg font-extrabold text-white">{title}</h3>
          <button onClick={onClose}><X className="w-5 h-5 text-gray-500 hover:text-white" /></button>
        </div>
        {children}
      </div>
    </div>
  );
}

// ── LOGIN ──────────────────────────────────────────────────────────────
function LoginScreen({ onLogin }) {
  const [un, setUn] = useState('');
  const [pw, setPw] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [err, setErr] = useState('');

  const submit = e => {
    e.preventDefault();
    const c = getCreds();
    if (un === c.username && pw === c.password) { onLogin(); }
    else setErr('Invalid username or password.');
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center px-4">
      <div className="bg-[#111] border border-white/10 rounded-2xl p-8 w-full max-w-sm shadow-2xl">
        <div className="flex items-center gap-3 mb-8">
          <img src="/logo.webp" alt="Instructo Edutech" className="h-10 w-auto object-contain" />
          <div>
            <p className="text-white font-extrabold text-sm">Instructo Admin</p>
            <p className="text-gray-500 text-xs">Sign in to continue</p>
          </div>
        </div>
        <form onSubmit={submit} className="space-y-4">
          <FL label="Username">
            <TInput value={un} onChange={setUn} placeholder="instructo" />
          </FL>
          <FL label="Password">
            <div className="relative">
              <input type={showPw ? 'text' : 'password'} value={pw} onChange={e => setPw(e.target.value)} placeholder="••••••••"
                className="w-full bg-[#0a0a0a] border border-white/12 rounded-xl px-4 py-2.5 pr-10 text-white text-sm focus:outline-none focus:border-white/40" />
              <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors">
                {showPw ? <X className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </FL>
          {err && <p className="text-red-400 text-xs bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">{err}</p>}
          <button type="submit" className="btn-primary w-full justify-center mt-2">Sign In →</button>
        </form>
        <div className="mt-5 text-center">
          <Link to="/" className="text-gray-600 text-xs hover:text-gray-400 transition-colors">← Back to website</Link>
        </div>
      </div>
    </div>
  );
}

// ── localStorage keys for dynamic sections ─────────────────────────────
const TESTIMONIALS_KEY = 'instructo_testimonials';
const WEBINARS_KEY = 'instructo_webinars';
const BLOG_KEY = 'instructo_blog';
const SETTINGS_KEY = 'instructo_settings';

const loadLS = (key, fallback) => {
  try { const v = JSON.parse(localStorage.getItem(key) || '[]'); return v && v.length ? v : fallback; }
  catch { return fallback; }
};
const loadLSObj = (key, fallback) => {
  try { const v = JSON.parse(localStorage.getItem(key) || 'null'); return v && Object.keys(v).length ? v : fallback; }
  catch { return fallback; }
};
const saveLS = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    window.dispatchEvent(new CustomEvent('instructo:data', { detail: { key } }));
  } catch {}
};

const initBlogPosts = [
  { id: 1, title: 'From ₹3 LPA to ₹24 LPA: What Actually Changed', excerpt: "Rahul was in a BPO job, applying to 50 companies a week with zero callbacks. Here's the exact 6-month journey that ended with a Google offer.", category: 'Alumni Stories', readTime: '5 min', date: 'Mar 18, 2026', author: 'Rahul Sharma', authorRole: 'SWE @ Google', avatar: 'https://i.pravatar.cc/40?img=11', image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&auto=format&fit=crop', featured: true, active: true },
  { id: 2, title: 'The React Skills That Actually Get You Hired in 2026', excerpt: 'Not just hooks and useState. The senior devs reviewing your code are looking for something completely different.', category: 'Tech Deep Dives', readTime: '7 min', date: 'Mar 15, 2026', author: 'Meera Patel', authorRole: 'Tech Lead @ Flipkart', avatar: 'https://i.pravatar.cc/40?img=5', image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&auto=format&fit=crop', featured: false, active: true },
  { id: 3, title: 'How to Answer "Tell Me About Yourself" Without Sounding Scripted', excerpt: "The question every interviewer asks. The answer 90% of candidates get wrong. Here's the 3-part framework that works.", category: 'Interview Prep', readTime: '4 min', date: 'Mar 12, 2026', author: 'Kiran Joshi', authorRole: 'Ex-Amazon, Career Coach', avatar: 'https://i.pravatar.cc/40?img=33', image: 'https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=600&auto=format&fit=crop', featured: false, active: true },
];

// ── NAV ITEMS ──────────────────────────────────────────────────────────
const NAV = [
  { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { key: 'categories', label: 'Categories', icon: FolderOpen },
  { key: 'subcategories', label: 'Sub Categories', icon: ChevronRight },
  { key: 'webinars', label: 'Webinars', icon: Video },
  { key: 'blog', label: 'Blog Posts', icon: BookOpen },
  { key: 'logos', label: 'Company Logos', icon: Building2 },
  { key: 'testimonials', label: 'Testimonials', icon: MessageSquare },
  { key: 'leads', label: 'Leads', icon: Users },
  { key: 'settings', label: 'Settings', icon: Settings },
];

// ── MAIN ───────────────────────────────────────────────────────────────
export default function AdminPage() {
  const [authed, setAuthed] = useState(() => sessionStorage.getItem('admin_auth') === '1');
  if (!authed) return <LoginScreen onLogin={() => { sessionStorage.setItem('admin_auth', '1'); setAuthed(true); }} />;
  return <Dashboard onLogout={() => { sessionStorage.removeItem('admin_auth'); setAuthed(false); }} />;
}

function Dashboard({ onLogout }) {
  const [section, setSection] = useState('dashboard');
  const [mobileNav, setMobileNav] = useState(false);

  const [testimonials, setTestimonialsRaw] = useState(() => loadLS(TESTIMONIALS_KEY, initTestimonials));
  const setTestimonials = (val) => {
    const next = typeof val === 'function' ? val(testimonials) : val;
    setTestimonialsRaw(next);
    saveLS(TESTIMONIALS_KEY, next);
  };
  const [webinars, setWebinarsRaw] = useState(() => loadLS(WEBINARS_KEY, initWebinars));
  const setWebinars = (val) => {
    const next = typeof val === 'function' ? val(webinars) : val;
    setWebinarsRaw(next);
    saveLS(WEBINARS_KEY, next);
  };
  const [blogPosts, setBlogPostsRaw] = useState(() => loadLS(BLOG_KEY, initBlogPosts));
  const setBlogPosts = (val) => {
    const next = typeof val === 'function' ? val(blogPosts) : val;
    setBlogPostsRaw(next);
    saveLS(BLOG_KEY, next);
  };
  const [logos, setLogos] = useState(initLogos);
  // ── Categories & subcategories — localStorage is the source of truth ──
  // Load initial values from localStorage (with fallback to initCategories if empty)
  const [categories, setCategoriesRaw] = useState(() => {
    const stored = loadCachedCollection(CATS_COL);
    return stored.length ? stored : initCategories;
  });
  const [subCategories, setSubCategoriesRaw] = useState(() => {
    const stored = loadCachedCollection(SUBS_COL);
    return stored.length ? stored : initSubCategories;
  });
  const [dbStatus] = useState('offline');
  const [settings, setSettingsRaw] = useState(() => loadLSObj(SETTINGS_KEY, initSettings));
  const setSettings = (val) => {
    const next = typeof val === 'function' ? val(settings) : val;
    setSettingsRaw(next);
    saveLS(SETTINGS_KEY, next);
  };

  // Persist seed data on first load if localStorage was empty
  useEffect(() => {
    if (!loadCachedCollection(CATS_COL).length) saveToStorage(CATS_KEY, initCategories);
    if (!loadCachedCollection(SUBS_COL).length) saveToStorage(SUBCATS_KEY, initSubCategories);
    if (!loadLS(TESTIMONIALS_KEY, []).length) saveLS(TESTIMONIALS_KEY, initTestimonials);
    if (!loadLS(WEBINARS_KEY, []).length) saveLS(WEBINARS_KEY, initWebinars);
    if (!loadLS(BLOG_KEY, []).length) saveLS(BLOG_KEY, initBlogPosts);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Save helper — always writes to localStorage + notifies other components
  const setCategories = (val) => {
    const next = typeof val === 'function' ? val(categories) : val;
    setCategoriesRaw(next);
    saveToStorage(CATS_KEY, next);
  };
  const setSubCategories = (val) => {
    const next = typeof val === 'function' ? val(subCategories) : val;
    setSubCategoriesRaw(next);
    saveToStorage(SUBCATS_KEY, next);
  };

  const [leads, setLeads] = useState([]);

  const [tModal, setTModal] = useState(null);
  const [wModal, setWModal] = useState(null);
  const [blogModal, setBlogModal] = useState(null);
  const [lModal, setLModal] = useState(null);
  const [catModal, setCatModal] = useState(null);
  const [scModal, setScModal] = useState(null);
  const [pwModal, setPwModal] = useState(false);

  const [lSearch, setLSearch] = useState('');
  const [lFilter, setLFilter] = useState('All');

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('instructo_leads') || '[]');
    if (!stored.length) {
      const demo = [
        { id: 1, name: 'Rohan Gupta', phone: '+91 98765 43210', email: 'rohan@gmail.com', course: 'Full Stack MERN Development', source: 'apply', date: new Date(Date.now() - 86400000).toISOString() },
        { id: 2, name: 'Sneha Kumar', phone: '+91 87654 32109', email: 'sneha@yahoo.com', course: '', source: 'contact', date: new Date(Date.now() - 172800000).toISOString() },
        { id: 3, name: 'Aditya Jain', phone: '+91 76543 21098', email: 'aditya@outlook.com', course: 'Data Science & Machine Learning', source: 'webinar', date: new Date(Date.now() - 259200000).toISOString() },
        { id: 4, name: 'Pooja Menon', phone: '+91 65432 10987', email: 'pooja@gmail.com', course: 'Generative AI & LLMs', source: 'mentor', date: new Date(Date.now() - 432000000).toISOString() },
      ];
      localStorage.setItem('instructo_leads', JSON.stringify(demo));
      setLeads(demo);
    } else setLeads(stored);
  }, []);

  const srcLabel = { apply: 'Apply Now', webinar: 'Webinar', contact: 'Contact', mentor: 'Mentor', brochure: 'Brochure' };
  const srcColor = { apply: 'green', webinar: 'blue', contact: 'default', mentor: 'yellow', brochure: 'purple' };
  const filteredLeads = leads.filter(l => {
    const ms = lFilter === 'All' || l.source === lFilter;
    const mq = !lSearch || l.name?.toLowerCase().includes(lSearch.toLowerCase()) || l.email?.toLowerCase().includes(lSearch.toLowerCase()) || (l.course || '').toLowerCase().includes(lSearch.toLowerCase());
    return ms && mq;
  });

  const go = k => { setSection(k); setMobileNav(false); };

  const SideNav = ({ isMobile }) => (
    <aside className={`${isMobile ? 'fixed inset-y-0 left-0 z-50 w-64 flex' : 'w-60 hidden md:flex'} flex-col bg-[#0d0d0d] border-r border-white/8 h-screen`}>
      <div className="p-4 border-b border-white/8 flex items-center justify-between gap-2">
        <Link to="/" className="flex items-center gap-2 min-w-0">
          <img src="/logo.webp" alt="Instructo Edutech" className="h-9 w-auto object-contain flex-shrink-0" />
          <div className="min-w-0"><p className="text-white font-bold text-sm truncate">Admin Panel</p>
            <div className="flex items-center gap-1">
              {dbStatus === 'ok' && <><Cloud className="w-2.5 h-2.5 text-green-400" /><p className="text-green-400 text-[9px] font-semibold">Cloud Sync ON</p></>}
              {dbStatus === 'offline' && <><CloudOff className="w-2.5 h-2.5 text-yellow-400" /><p className="text-yellow-400 text-[9px] font-semibold">Local Only</p></>}
              {dbStatus === 'connecting' && <p className="text-gray-600 text-[9px]">Connecting…</p>}
            </div>
          </div>
        </Link>
        {isMobile && <button onClick={() => setMobileNav(false)} className="flex-shrink-0"><X className="w-4 h-4 text-gray-500" /></button>}
      </div>
      <nav className="flex-1 p-2.5 space-y-0.5 overflow-y-auto">
        {NAV.map(({ key, label, icon: Icon }) => (
          <button key={key} onClick={() => go(key)} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${section === key ? 'bg-white text-black' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}>
            <Icon className="w-4 h-4 flex-shrink-0" /> {label}
            {key === 'leads' && leads.length > 0 && <span className="ml-auto text-[10px] bg-white/10 text-gray-300 px-1.5 py-0.5 rounded-full">{leads.length}</span>}
          </button>
        ))}
      </nav>
      <div className="p-2.5 border-t border-white/8 space-y-0.5">
        <button onClick={() => { setPwModal(true); setMobileNav(false); }} className="w-full flex items-center gap-3 px-3 py-2.5 text-gray-400 hover:text-white text-sm rounded-lg hover:bg-white/5 transition-colors">
          <KeyRound className="w-4 h-4" /> Change Password
        </button>
        <button onClick={onLogout} className="w-full flex items-center gap-3 px-3 py-2.5 text-gray-400 hover:text-white text-sm rounded-lg hover:bg-white/5 transition-colors">
          <LogOut className="w-4 h-4" /> Sign Out
        </button>
      </div>
    </aside>
  );

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex">
      <SideNav isMobile={false} />
      {mobileNav && <><SideNav isMobile /><div className="fixed inset-0 z-40 bg-black/60" onClick={() => setMobileNav(false)} /></>}

      <main className="flex-1 overflow-auto min-w-0">
        {/* mobile top bar */}
        <div className="md:hidden flex items-center gap-3 px-4 h-14 border-b border-white/8 bg-[#0d0d0d] sticky top-0 z-30">
          <button onClick={() => setMobileNav(true)} className="text-gray-400"><Menu className="w-5 h-5" /></button>
          <p className="text-white font-bold text-sm capitalize">{section}</p>
        </div>

        <div className="p-5 md:p-8">

          {/* DASHBOARD */}
          {section === 'dashboard' && (
            <div>
              <h1 className="text-2xl font-extrabold mb-1">Dashboard</h1>
              <p className="text-gray-500 text-sm mb-8">Welcome back, Instructo.</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
                {[
                  { label: 'Total Leads', val: leads.length, icon: <Users className="w-5 h-5" />, color: 'text-blue-400' },
                  { label: 'Categories', val: categories.filter(c => c.active).length, icon: <FolderOpen className="w-5 h-5" />, color: 'text-green-400' },
                  { label: 'Testimonials', val: testimonials.filter(t => t.active).length, icon: <MessageSquare className="w-5 h-5" />, color: 'text-yellow-400' },
                  { label: 'Live Webinars', val: webinars.filter(w => w.active).length, icon: <Video className="w-5 h-5" />, color: 'text-purple-400' },
                  { label: 'Blog Posts', val: blogPosts.filter(b => b.active!==false).length, icon: <BookOpen className="w-5 h-5" />, color: 'text-pink-400' },
                ].map((s, i) => (
                  <div key={i} className="bg-[#111] border border-white/8 rounded-2xl p-5">
                    <div className={`${s.color} mb-3`}>{s.icon}</div>
                    <p className="text-white font-black text-2xl mb-0.5">{s.val}</p>
                    <p className="text-gray-500 text-xs">{s.label}</p>
                  </div>
                ))}
              </div>
              <div className="grid lg:grid-cols-2 gap-6">
                <QuickList title="Recent Leads" onMore={() => go('leads')} items={leads.slice(0, 4).map(l => ({
                  primary: l.name, secondary: l.course || 'No course', badge: <Badge text={srcLabel[l.source] || l.source} color={srcColor[l.source]} />
                }))} />
                <QuickList title="Categories" onMore={() => go('categories')} items={categories.slice(0, 5).map(c => ({
                  primary: c.name,
                  secondary: `${subCategories.filter(s => s.categoryId === c.id).length} sub-categories`,
                  badge: <Badge text={c.active ? 'Active' : 'Hidden'} color={c.active ? 'green' : 'red'} />
                }))} />
              </div>
            </div>
          )}

          {/* CATEGORIES */}
          {section === 'categories' && (
            <Section title="Categories" subtitle={`${categories.length} total`} onAdd={() => setCatModal('new')} addLabel="Add Category">
              <div className="bg-[#111] border border-white/8 rounded-2xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[400px]">
                    <Thead cols={['Category Name', 'Sub Categories', 'Status', 'Actions']} />
                    <tbody>
                      {categories.map(cat => {
                        const subCount = subCategories.filter(s => s.categoryId === cat.id).length;
                        return (
                          <tr key={cat.id} className="border-b border-white/5 last:border-0 hover:bg-white/2">
                            <td className="px-5 py-4">
                              <div className="flex items-center gap-2.5">
                                <div className="w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center flex-shrink-0">
                                  <FolderOpen className="w-4 h-4 text-gray-400" />
                                </div>
                                <p className="text-white font-semibold text-sm">{cat.name}</p>
                              </div>
                            </td>
                            <td className="px-5 py-4 text-gray-400 text-sm">{subCount} sub-categories</td>
                            <td className="px-5 py-4">
                              <button onClick={() => setCategories(categories.map(x => x.id===cat.id?{...x,active:!x.active}:x))}>
                                <Badge text={cat.active?'Active':'Hidden'} color={cat.active?'green':'red'} />
                              </button>
                            </td>
                            <td className="px-5 py-4">
                              <RowActions
                                onEdit={() => setCatModal(cat)}
                                onDelete={() => {
                                  setCategories(categories.filter(x => x.id!==cat.id));
                                  setSubCategories(subCategories.filter(s => s.categoryId!==cat.id));
                                }}
                              />
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
                {categories.length === 0 && (
                  <div className="py-14 text-center"><p className="text-gray-500 text-sm">No categories yet. Add your first one.</p></div>
                )}
              </div>
            </Section>
          )}

          {/* SUB CATEGORIES */}
          {section === 'subcategories' && (
            <Section title="Sub Categories" subtitle={`${subCategories.length} total`} onAdd={() => setScModal('new')} addLabel="Add Sub Category">
              <div className="bg-[#111] border border-white/8 rounded-2xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[440px]">
                    <Thead cols={['Sub Category', 'Parent Category', 'Status', 'Actions']} />
                    <tbody>
                      {subCategories.map(sc => {
                        const parentCat = categories.find(c => c.id === sc.categoryId);
                        return (
                          <tr key={sc.id} className="border-b border-white/5 last:border-0 hover:bg-white/2">
                            <td className="px-5 py-4 text-white font-medium text-sm">{sc.name}</td>
                            <td className="px-5 py-4">
                              {parentCat
                                ? <Badge text={parentCat.name} color="blue" />
                                : <span className="text-gray-600 text-xs">—</span>}
                            </td>
                            <td className="px-5 py-4">
                              <button onClick={() => setSubCategories(subCategories.map(x => x.id===sc.id?{...x,active:!x.active}:x))}>
                                <Badge text={sc.active?'Active':'Hidden'} color={sc.active?'green':'red'} />
                              </button>
                            </td>
                            <td className="px-5 py-4">
                              <RowActions onEdit={() => setScModal(sc)} onDelete={() => setSubCategories(subCategories.filter(x => x.id!==sc.id))} />
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
                {subCategories.length === 0 && (
                  <div className="py-14 text-center"><p className="text-gray-500 text-sm">No sub-categories yet. Add your first one.</p></div>
                )}
              </div>
            </Section>
          )}

          {/* WEBINARS */}
          {section === 'webinars' && (
            <Section title="Webinars" subtitle={`${webinars.length} total`} onAdd={() => setWModal('new')} addLabel="Add Webinar">
              <div className="space-y-3">
                {webinars.map(w => (
                  <div key={w.id} className={`bg-[#111] border rounded-2xl px-5 py-4 flex items-center justify-between gap-4 ${w.active?'border-white/8':'border-white/4 opacity-60'}`}>
                    <div className="flex-1 min-w-0">
                      <p className="text-white font-semibold text-sm truncate">{w.title}</p>
                      <p className="text-gray-500 text-xs mt-0.5">{w.date} · {w.time} · {w.host} · {w.seats} seats</p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <button onClick={() => setWebinars(webinars.map(x => x.id===w.id?{...x,active:!x.active}:x))}><Badge text={w.active?'Active':'Hidden'} color={w.active?'green':'red'} /></button>
                      <RowActions onEdit={() => setWModal(w)} onDelete={() => setWebinars(webinars.filter(x => x.id!==w.id))} />
                    </div>
                  </div>
                ))}
              </div>
            </Section>
          )}

          {/* BLOG POSTS */}
          {section === 'blog' && (
            <Section title="Blog Posts" subtitle={`${blogPosts.length} total`} onAdd={() => setBlogModal('new')} addLabel="Add Post">
              <div className="space-y-3">
                {blogPosts.map(post => (
                  <div key={post.id} className={`bg-[#111] border rounded-2xl px-5 py-4 flex items-start gap-4 ${post.active!==false?'border-white/8':'border-white/4 opacity-60'}`}>
                    {post.image && (
                      <img src={post.image} alt={post.title} className="w-16 h-16 rounded-xl object-cover flex-shrink-0 hidden sm:block" onError={e=>e.target.style.display='none'} />
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className="text-[10px] font-bold text-blue-400 bg-blue-500/10 border border-blue-500/20 px-2 py-0.5 rounded-full">{post.category}</span>
                        {post.featured && <span className="text-[10px] font-bold text-yellow-400 bg-yellow-500/10 border border-yellow-500/20 px-2 py-0.5 rounded-full">Featured</span>}
                      </div>
                      <p className="text-white font-semibold text-sm truncate">{post.title}</p>
                      <p className="text-gray-500 text-xs mt-0.5 line-clamp-1">{post.excerpt}</p>
                      <p className="text-gray-600 text-[10px] mt-1">{post.author} · {post.date} · {post.readTime} read</p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <button onClick={() => setBlogPosts(blogPosts.map(x => x.id===post.id?{...x,active:x.active===false}:x))}>
                        <Badge text={post.active!==false?'Visible':'Hidden'} color={post.active!==false?'green':'red'} />
                      </button>
                      <RowActions onEdit={() => setBlogModal(post)} onDelete={() => setBlogPosts(blogPosts.filter(x => x.id!==post.id))} />
                    </div>
                  </div>
                ))}
                {blogPosts.length === 0 && (
                  <div className="py-14 text-center bg-[#111] border border-white/8 rounded-2xl">
                    <p className="text-gray-500 text-sm">No blog posts yet. Add your first one.</p>
                  </div>
                )}
              </div>
            </Section>
          )}

          {/* LOGOS */}
          {section === 'logos' && (
            <Section title="Company Logos" subtitle="Alumni marquee section" onAdd={() => setLModal('new')} addLabel="Add Logo">
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {logos.map(logo => (
                  <div key={logo.id} className={`bg-[#111] border rounded-2xl p-4 flex flex-col items-center gap-3 ${logo.active?'border-white/8':'border-white/4 opacity-50'}`}>
                    <div className="h-12 flex items-center justify-center w-full">
                      {logo.logo ? <img src={logo.logo} alt={logo.name} className="max-h-10 max-w-full object-contain" onError={e => e.target.style.display='none'} /> : <Building2 className="w-8 h-8 text-gray-600" />}
                    </div>
                    <p className="text-white text-xs font-semibold">{logo.name}</p>
                    <div className="flex items-center gap-1.5">
                      <button onClick={() => setLogos(logos.map(x => x.id===logo.id?{...x,active:!x.active}:x))}><Badge text={logo.active?'On':'Off'} color={logo.active?'green':'red'} /></button>
                      <RowActions small onEdit={() => setLModal(logo)} onDelete={() => setLogos(logos.filter(x => x.id!==logo.id))} />
                    </div>
                  </div>
                ))}
              </div>
            </Section>
          )}

          {/* TESTIMONIALS */}
          {section === 'testimonials' && (
            <Section title="Testimonials" subtitle={`${testimonials.length} total`} onAdd={() => setTModal('new')} addLabel="Add Testimonial">
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {testimonials.map(t => (
                  <div key={t.id} className={`bg-[#111] border rounded-2xl p-5 flex flex-col gap-3 ${t.active?'border-white/8':'border-white/4 opacity-60'}`}>
                    <div className="flex items-center justify-between">
                      <div className="flex gap-0.5">{Array(t.rating).fill(0).map((_,i) => <Star key={i} className="w-3.5 h-3.5 text-yellow-400" fill="currentColor" />)}</div>
                      <Badge text={t.active?'Visible':'Hidden'} color={t.active?'green':'red'} />
                    </div>
                    <p className="text-gray-400 text-sm italic flex-1">"{t.quote}"</p>
                    <div className="flex items-center gap-2.5 pt-3 border-t border-white/5">
                      <img src={t.avatar||`https://i.pravatar.cc/80?img=${t.id}`} alt={t.name} className="w-10 h-10 rounded-full border border-white/10 object-cover" onError={e => e.target.src=`https://i.pravatar.cc/80?img=${t.id}`} />
                      <div className="flex-1 min-w-0"><p className="text-white text-xs font-bold truncate">{t.name}</p><p className="text-gray-500 text-[10px]">{t.role} · {t.package}</p></div>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => setTestimonials(testimonials.map(x => x.id===t.id?{...x,active:!x.active}:x))} className="flex-1 text-xs py-1.5 rounded-lg border border-white/10 text-gray-400 hover:text-white transition-colors">{t.active?'Hide':'Show'}</button>
                      <button onClick={() => setTModal(t)} className="flex-1 text-xs py-1.5 rounded-lg border border-white/10 text-gray-400 hover:text-white transition-colors">Edit</button>
                      <button onClick={() => setTestimonials(testimonials.filter(x => x.id!==t.id))} className="px-3 text-xs py-1.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400"><Trash2 className="w-3 h-3" /></button>
                    </div>
                  </div>
                ))}
              </div>
            </Section>
          )}

          {/* LEADS */}
          {section === 'leads' && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <div><h1 className="text-2xl font-extrabold mb-1">Leads & Enquiries</h1><p className="text-gray-500 text-sm">{filteredLeads.length} of {leads.length} leads</p></div>
              </div>
              <div className="flex flex-wrap gap-3 mb-5">
                <div className="relative"><Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-500" /><input type="text" placeholder="Search…" value={lSearch} onChange={e => setLSearch(e.target.value)} className="bg-[#111] border border-white/10 rounded-xl pl-9 pr-4 py-2 text-white text-sm placeholder-gray-500 focus:outline-none w-52" /></div>
                {['All','apply','webinar','contact','mentor'].map(s => (
                  <button key={s} onClick={() => setLFilter(s)} className={`text-xs px-3 py-2 rounded-lg border font-medium transition-all ${lFilter===s?'bg-white text-black border-white':'border-white/12 text-gray-400 hover:border-white/25 hover:text-white'}`}>
                    {s==='All'?'All':srcLabel[s]}
                  </button>
                ))}
              </div>
              <div className="bg-[#111] border border-white/8 rounded-2xl overflow-hidden">
                {filteredLeads.length ? (
                  <div className="overflow-x-auto"><table className="w-full min-w-[680px]">
                    <Thead cols={['Name','Phone','Email','Course','Source','Date']} />
                    <tbody>
                      {filteredLeads.map(l => (
                        <tr key={l.id} className="border-b border-white/5 last:border-0 hover:bg-white/2">
                          <td className="px-5 py-4"><div className="flex items-center gap-2.5"><div className="w-7 h-7 bg-white/5 rounded-full flex items-center justify-center text-white font-bold text-xs flex-shrink-0">{l.name?.[0]}</div><p className="text-white text-sm">{l.name}</p></div></td>
                          <td className="px-5 py-4 text-gray-300 text-sm">{l.phone}</td>
                          <td className="px-5 py-4 text-gray-300 text-sm">{l.email}</td>
                          <td className="px-5 py-4 text-gray-400 text-xs max-w-[160px] truncate">{l.course||'—'}</td>
                          <td className="px-5 py-4"><Badge text={srcLabel[l.source]||l.source} color={srcColor[l.source]||'default'} /></td>
                          <td className="px-5 py-4 text-gray-500 text-xs whitespace-nowrap">{new Date(l.date).toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'})}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table></div>
                ) : <div className="py-16 text-center"><p className="text-gray-500 text-sm">No leads found.</p></div>}
              </div>
            </div>
          )}

          {/* SETTINGS */}
          {section === 'settings' && <SettingsPanel settings={settings} setSettings={setSettings} onPw={() => setPwModal(true)} dbStatus={dbStatus} />}

        </div>
      </main>

      {/* MODALS */}
      {tModal && <TestimonialModal t={tModal==='new'?null:tModal} onSave={s=>{setTestimonials(testimonials.some(t=>t.id===s.id)?testimonials.map(t=>t.id===s.id?s:t):[...testimonials,s]);setTModal(null);}} onClose={()=>setTModal(null)} />}
      {wModal && <WebinarModal w={wModal==='new'?null:wModal} onSave={s=>{setWebinars(webinars.some(x=>x.id===s.id)?webinars.map(x=>x.id===s.id?s:x):[...webinars,s]);setWModal(null);}} onClose={()=>setWModal(null)} />}
      {blogModal && <BlogModal post={blogModal==='new'?null:blogModal} onSave={s=>{setBlogPosts(blogPosts.some(x=>x.id===s.id)?blogPosts.map(x=>x.id===s.id?s:x):[...blogPosts,s]);setBlogModal(null);}} onClose={()=>setBlogModal(null)} />}
      {lModal && <LogoModal logo={lModal==='new'?null:lModal} onSave={s=>{setLogos(logos.some(x=>x.id===s.id)?logos.map(x=>x.id===s.id?s:x):[...logos,s]);setLModal(null);}} onClose={()=>setLModal(null)} />}
      {catModal && <CatModal cat={catModal==='new'?null:catModal} onSave={s=>{setCategories(categories.some(x=>x.id===s.id)?categories.map(x=>x.id===s.id?s:x):[...categories,s]);setCatModal(null);}} onClose={()=>setCatModal(null)} />}
      {scModal && <SubCatModal sc={scModal==='new'?null:scModal} categories={categories} onSave={s=>{setSubCategories(subCategories.some(x=>x.id===s.id)?subCategories.map(x=>x.id===s.id?s:x):[...subCategories,s]);setScModal(null);}} onClose={()=>setScModal(null)} />}
      {pwModal && <PwModal onClose={()=>setPwModal(false)} />}
    </div>
  );
}

// ── shared layout helpers ──────────────────────────────────────────────
function Section({ title, subtitle, onAdd, addLabel, children }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div><h1 className="text-2xl font-extrabold mb-1">{title}</h1><p className="text-gray-500 text-sm">{subtitle}</p></div>
        {onAdd && <button onClick={onAdd} className="btn-primary text-sm flex items-center gap-1.5"><Plus className="w-4 h-4" />{addLabel}</button>}
      </div>
      {children}
    </div>
  );
}
function Thead({ cols }) {
  return <thead><tr className="border-b border-white/8">{cols.map(c => <th key={c} className="text-left px-5 py-3.5 text-gray-500 text-xs font-semibold uppercase tracking-wider">{c}</th>)}</tr></thead>;
}
function RowActions({ onEdit, onDelete, small }) {
  const sz = small ? 'w-6 h-6' : 'w-7 h-7';
  return (
    <div className="flex gap-1.5">
      <button onClick={onEdit} className={`${sz} rounded-lg bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors`}><Edit2 className="w-3 h-3 text-gray-400" /></button>
      <button onClick={onDelete} className={`${sz} rounded-lg bg-red-500/10 flex items-center justify-center hover:bg-red-500/20 transition-colors`}><Trash2 className="w-3 h-3 text-red-400" /></button>
    </div>
  );
}
function QuickList({ title, onMore, items }) {
  return (
    <div className="bg-[#111] border border-white/8 rounded-2xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-white font-bold">{title}</h2>
        <button onClick={onMore} className="text-gray-500 text-xs hover:text-white transition-colors">View all →</button>
      </div>
      {items.map((item, i) => (
        <div key={i} className="flex items-center gap-3 py-2.5 border-b border-white/5 last:border-0">
          <div className="w-7 h-7 bg-white/5 rounded-full flex items-center justify-center text-white font-bold text-xs flex-shrink-0">{item.primary?.[0]}</div>
          <div className="flex-1 min-w-0"><p className="text-white text-sm font-medium truncate">{item.primary}</p><p className="text-gray-500 text-xs truncate">{item.secondary}</p></div>
          {item.badge}
        </div>
      ))}
    </div>
  );
}

// ── Settings ───────────────────────────────────────────────────────────
const SYNC_KEYS = ['instructo_categories', 'instructo_subcategories'];

function SettingsPanel({ settings, setSettings, onPw, dbStatus = 'offline' }) {
  const [form, setForm] = useState(settings);
  const [saved, setSaved] = useState(false);
  const [importStatus, setImportStatus] = useState(''); // '', 'ok', 'err'
  const importRef = useRef();
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const setSocial = (k, v) => setForm(f => ({ ...f, social: { ...f.social, [k]: v } }));
  const save = () => { setSettings(form); setSaved(true); setTimeout(() => setSaved(false), 2000); };

  const exportData = () => {
    const snapshot = {};
    SYNC_KEYS.forEach(k => {
      try { snapshot[k] = JSON.parse(localStorage.getItem(k) || '[]'); } catch { snapshot[k] = []; }
    });
    const json = JSON.stringify(snapshot, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `instructo-data-${new Date().toISOString().slice(0,10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importData = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        let count = 0;
        SYNC_KEYS.forEach(k => {
          if (Array.isArray(data[k])) {
            localStorage.setItem(k, JSON.stringify(data[k]));
            window.dispatchEvent(new CustomEvent('instructo:data', { detail: { key: k } }));
            count++;
          }
        });
        // Also push to Firestore if available
        if (Array.isArray(data['instructo_categories'])) {
          syncCollection(CATS_COL, data['instructo_categories']).catch(() => {});
        }
        if (Array.isArray(data['instructo_subcategories'])) {
          syncCollection(SUBS_COL, data['instructo_subcategories']).catch(() => {});
        }
        if (count > 0) { setImportStatus('ok'); setTimeout(() => setImportStatus(''), 3000); }
        else { setImportStatus('err'); setTimeout(() => setImportStatus(''), 3000); }
      } catch {
        setImportStatus('err'); setTimeout(() => setImportStatus(''), 3000);
      }
    };
    reader.readAsText(file);
    if (importRef.current) importRef.current.value = '';
  };

  return (
    <div className="max-w-2xl space-y-6">
      <h1 className="text-2xl font-extrabold mb-1">Settings</h1>

      {/* ── FIREBASE / CLOUD SYNC STATUS ── */}
      <div className="bg-[#111] border border-white/8 rounded-2xl p-6 space-y-4">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 bg-blue-500/10 border border-blue-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
            <Cloud className="w-5 h-5 text-blue-400" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white font-bold text-sm mb-1">Firebase Cloud Sync</p>
            <p className="text-gray-500 text-xs leading-relaxed">When connected, every change you make in the admin is saved to Firebase Firestore and reflects on <span className="text-white font-semibold">all devices instantly</span> — no manual export/import needed.</p>
          </div>
        </div>

        <div className={`rounded-xl px-4 py-3 border flex items-center gap-3 ${
          dbStatus === 'ok' ? 'bg-green-500/8 border-green-500/20' :
          dbStatus === 'offline' ? 'bg-yellow-500/8 border-yellow-500/20' :
          'bg-white/3 border-white/10'
        }`}>
          {dbStatus === 'ok' && <><div className="w-2 h-2 rounded-full bg-green-400 flex-shrink-0 animate-pulse" /><p className="text-green-400 text-xs font-bold">Connected to Firebase — cloud sync active</p></>}
          {dbStatus === 'offline' && <><CloudOff className="w-4 h-4 text-yellow-400 flex-shrink-0" /><p className="text-yellow-400 text-xs font-bold">Not configured — running in local-only mode</p></>}
          {dbStatus === 'connecting' && <><div className="w-2 h-2 rounded-full bg-gray-500 flex-shrink-0" /><p className="text-gray-500 text-xs">Connecting to Firebase…</p></>}
        </div>

        {dbStatus !== 'ok' && (
          <div className="bg-[#0a0a0a] border border-white/8 rounded-xl p-4 space-y-2">
            <p className="text-white font-bold text-xs mb-2">Setup Firebase in 5 minutes</p>
            <ol className="text-gray-400 text-xs space-y-1.5 list-decimal list-inside">
              <li>Go to <span className="text-blue-400 font-mono">console.firebase.google.com</span> and create a project</li>
              <li>Add a Web app → copy the config values shown</li>
              <li>Enable <span className="text-white font-semibold">Firestore Database</span> (test mode is fine)</li>
              <li>Create a file called <span className="text-white font-mono">.env.local</span> in your project root</li>
              <li>Paste your values as shown in <span className="text-white font-mono">src/firebase.js</span></li>
              <li>Restart the dev server — cloud sync will activate automatically</li>
            </ol>
          </div>
        )}
      </div>

      {/* ── DATA SYNC (backup / offline) ── */}
      <div className="bg-[#111] border border-white/8 rounded-2xl p-6 space-y-5">
        <div className="border-b border-white/8 pb-3">
          <p className="text-white font-bold text-sm">Data Backup</p>
          <p className="text-gray-500 text-xs mt-1">Export a JSON backup of your categories &amp; programs. Also useful for migrating data to a new Firebase project.</p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {/* Export */}
          <div className="bg-white/3 border border-white/8 rounded-xl p-4 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-green-500/10 border border-green-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <Download className="w-4 h-4 text-green-400" />
              </div>
              <div>
                <p className="text-white font-bold text-xs">Export Backup</p>
                <p className="text-gray-500 text-[10px]">Download a .json backup file</p>
              </div>
            </div>
            <p className="text-gray-500 text-xs leading-relaxed">Downloads all categories &amp; sub-categories as a <code className="text-gray-300 bg-white/5 px-1 rounded">.json</code> file.</p>
            <button onClick={exportData} className="w-full flex items-center justify-center gap-2 bg-green-500/10 border border-green-500/25 text-green-400 text-xs font-bold px-4 py-2.5 rounded-xl hover:bg-green-500/20 transition-colors">
              <Download className="w-3.5 h-3.5" /> Download Backup
            </button>
          </div>

          {/* Import */}
          <div className="bg-white/3 border border-white/8 rounded-xl p-4 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-blue-500/10 border border-blue-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <Upload className="w-4 h-4 text-blue-400" />
              </div>
              <div>
                <p className="text-white font-bold text-xs">Import / Migrate</p>
                <p className="text-gray-500 text-[10px]">Restore from backup file</p>
              </div>
            </div>
            <p className="text-gray-500 text-xs leading-relaxed">Upload a backup file to restore data. Also pushes to Firebase if connected.</p>
            <label className={`w-full flex items-center justify-center gap-2 text-xs font-bold px-4 py-2.5 rounded-xl cursor-pointer transition-colors ${
              importStatus === 'ok' ? 'bg-green-500/20 border border-green-500/40 text-green-400' :
              importStatus === 'err' ? 'bg-red-500/15 border border-red-500/30 text-red-400' :
              'bg-blue-500/10 border border-blue-500/25 text-blue-400 hover:bg-blue-500/20'
            }`}>
              {importStatus === 'ok' ? <><Check className="w-3.5 h-3.5" /> Imported!</> :
               importStatus === 'err' ? <><X className="w-3.5 h-3.5" /> Invalid file</> :
               <><Upload className="w-3.5 h-3.5" /> Upload Backup File</>}
              <input ref={importRef} type="file" accept=".json,application/json" className="hidden" onChange={e => importData(e.target.files?.[0])} />
            </label>
          </div>
        </div>
      </div>

      <div className="bg-[#111] border border-white/8 rounded-2xl p-6 space-y-4">
        <p className="text-white font-bold text-sm border-b border-white/8 pb-3">Contact Information</p>
        <FL label="Phone"><TInput value={form.phone} onChange={v => set('phone', v)} placeholder="+91 80000 12345" /></FL>
        <FL label="Email"><TInput value={form.email} onChange={v => set('email', v)} placeholder="hello@instructo.in" /></FL>
        <FL label="Address"><TInput value={form.address} onChange={v => set('address', v)} placeholder="Koramangala, Bangalore" /></FL>
      </div>
      <div className="bg-[#111] border border-white/8 rounded-2xl p-6 space-y-4">
        <p className="text-white font-bold text-sm border-b border-white/8 pb-3">Social Media Links</p>
        {[{k:'twitter',icon:<Twitter className="w-4 h-4"/>,label:'Twitter / X'},{k:'linkedin',icon:<Linkedin className="w-4 h-4"/>,label:'LinkedIn'},{k:'instagram',icon:<Instagram className="w-4 h-4"/>,label:'Instagram'},{k:'youtube',icon:<Youtube className="w-4 h-4"/>,label:'YouTube'}].map(({k,icon,label}) => (
          <div key={k} className="flex items-center gap-3">
            <div className="w-9 h-9 bg-white/5 rounded-lg flex items-center justify-center text-gray-400 flex-shrink-0">{icon}</div>
            <TInput value={form.social[k]} onChange={v => setSocial(k, v)} placeholder="https://..." />
          </div>
        ))}
      </div>
      <div className="bg-[#111] border border-white/8 rounded-2xl p-6">
        <p className="text-white font-bold text-sm border-b border-white/8 pb-3 mb-4">Admin Password</p>
        <button onClick={onPw} className="btn-outline text-sm flex items-center gap-2"><KeyRound className="w-4 h-4" /> Change Password</button>
      </div>
      <button onClick={save} className={`btn-primary flex items-center gap-2 ${saved ? '!bg-green-500 !border-green-500' : ''}`}>{saved ? <><Check className="w-4 h-4" /> Saved!</> : 'Save Settings →'}</button>
    </div>
  );
}

// ── Change Password Modal ──────────────────────────────────────────────
function PwModal({ onClose }) {
  const [f, setF] = useState({ cur: '', nw: '', cnf: '' });
  const [err, setErr] = useState('');
  const [ok, setOk] = useState(false);
  const submit = e => {
    e.preventDefault();
    const c = getCreds();
    if (f.cur !== c.password) { setErr('Current password incorrect.'); return; }
    if (f.nw.length < 6) { setErr('New password must be at least 6 characters.'); return; }
    if (f.nw !== f.cnf) { setErr('Passwords do not match.'); return; }
    localStorage.setItem(CREDS_KEY, JSON.stringify({ ...c, password: f.nw }));
    setOk(true); setTimeout(onClose, 1500);
  };
  return (
    <ModalWrap title="Change Password" onClose={onClose}>
      {ok ? <div className="text-center py-4"><Check className="w-10 h-10 text-green-400 mx-auto mb-2" /><p className="text-white font-bold">Password updated!</p></div> : (
        <form onSubmit={submit} className="space-y-4">
          {[{k:'cur',l:'Current Password'},{k:'nw',l:'New Password'},{k:'cnf',l:'Confirm New Password'}].map(({k,l}) => (
            <FL key={k} label={l}><input type="password" value={f[k]} onChange={e => setF(p=>({...p,[k]:e.target.value}))} placeholder="••••••••" className="w-full bg-[#0a0a0a] border border-white/12 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none" /></FL>
          ))}
          {err && <p className="text-red-400 text-xs bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">{err}</p>}
          <div className="flex gap-3 pt-1"><button type="submit" className="btn-primary flex-1 justify-center">Update →</button><button type="button" onClick={onClose} className="btn-outline px-4">Cancel</button></div>
        </form>
      )}
    </ModalWrap>
  );
}

// ── Form Modals ────────────────────────────────────────────────────────
function TestimonialModal({ t, onSave, onClose }) {
  const [f, setF] = useState(t || { name:'', role:'', course:'', quote:'', rating:5, package:'', avatar:'', active:true });
  const set = (k,v) => setF(p=>({...p,[k]:v}));
  return (
    <ModalWrap title={t?'Edit Testimonial':'Add Testimonial'} onClose={onClose}>
      <div className="space-y-4">
        <FL label="Profile Photo"><ImagePicker value={f.avatar} onChange={v=>set('avatar',v)} /></FL>
        <div className="grid grid-cols-2 gap-3">
          <FL label="Name *"><TInput value={f.name} onChange={v=>set('name',v)} placeholder="Rahul Sharma" /></FL>
          <FL label="Role & Company"><TInput value={f.role} onChange={v=>set('role',v)} placeholder="SWE @ Google" /></FL>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <FL label="Course"><TInput value={f.course} onChange={v=>set('course',v)} placeholder="Full Stack Dev" /></FL>
          <FL label="Package (CTC)"><TInput value={f.package} onChange={v=>set('package',v)} placeholder="24 LPA" /></FL>
        </div>
        <FL label="Quote *"><TInput value={f.quote} onChange={v=>set('quote',v)} placeholder="Write the testimonial here..." rows={3} /></FL>
        <label className="flex items-center gap-3 cursor-pointer"><input type="checkbox" checked={f.active} onChange={e=>set('active',e.target.checked)} className="w-4 h-4 rounded" /><span className="text-gray-300 text-sm">Show on website</span></label>
      </div>
      <div className="flex gap-3 mt-5"><button onClick={() => onSave({...f,id:f.id||Date.now()})} className="btn-primary flex-1 justify-center">Save →</button><button onClick={onClose} className="btn-outline px-4">Cancel</button></div>
    </ModalWrap>
  );
}

function WebinarModal({ w, onSave, onClose }) {
  const [f, setF] = useState(w || { title:'', date:'', time:'', duration:'60 min', host:'', hostRole:'', description:'', highlights:[], seats:100, tag:'Career', active:true });
  const set = (k,v) => setF(p=>({...p,[k]:v}));
  const [nHighlight, setNHighlight] = useState('');
  return (
    <ModalWrap title={w?'Edit Webinar':'Add Webinar'} onClose={onClose} wide>
      <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-1">
        <FL label="Title *"><TInput value={f.title} onChange={v=>set('title',v)} placeholder="How to Land Your First Tech Job in 2026" /></FL>
        <FL label="Description"><TInput value={f.description} onChange={v=>set('description',v)} placeholder="Brief description of the webinar..." rows={2} /></FL>
        <div className="grid grid-cols-2 gap-3">
          <FL label="Date"><TInput value={f.date} onChange={v=>set('date',v)} type="date" /></FL>
          <FL label="Time"><TInput value={f.time} onChange={v=>set('time',v)} placeholder="7:00 PM IST" /></FL>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <FL label="Duration"><TInput value={f.duration} onChange={v=>set('duration',v)} placeholder="60 min" /></FL>
          <FL label="Seats Available"><TInput value={String(f.seats)} onChange={v=>set('seats',parseInt(v)||0)} placeholder="100" type="number" /></FL>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <FL label="Host Name"><TInput value={f.host} onChange={v=>set('host',v)} placeholder="Rohit Verma" /></FL>
          <FL label="Host Role"><TInput value={f.hostRole} onChange={v=>set('hostRole',v)} placeholder="Senior SWE @ Google" /></FL>
        </div>
        <FL label="Tag / Category"><TInput value={f.tag} onChange={v=>set('tag',v)} placeholder="Career, Technical, Data Science..." /></FL>
        <FL label="Highlights (what attendees will learn)">
          <div className="flex gap-2 mb-2">
            <input value={nHighlight} onChange={e=>setNHighlight(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'){e.preventDefault();if(nHighlight.trim()){set('highlights',[...(f.highlights||[]),nHighlight.trim()]);setNHighlight('');}}}}
              placeholder="e.g. Live mock interview walkthrough" className="flex-1 bg-[#0a0a0a] border border-white/12 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none" />
            <button type="button" onClick={()=>{if(nHighlight.trim()){set('highlights',[...(f.highlights||[]),nHighlight.trim()]);setNHighlight('');}}} className="btn-primary text-xs px-3">Add</button>
          </div>
          {(f.highlights||[]).map((h,i)=>(
            <div key={i} className="flex items-center gap-2 bg-white/3 rounded-lg px-3 py-2 mb-1.5">
              <span className="flex-1 text-gray-300 text-xs">{h}</span>
              <button onClick={()=>set('highlights',(f.highlights||[]).filter((_,idx)=>idx!==i))}><X className="w-3 h-3 text-gray-600 hover:text-red-400" /></button>
            </div>
          ))}
        </FL>
        <label className="flex items-center gap-3 cursor-pointer"><input type="checkbox" checked={f.active} onChange={e=>set('active',e.target.checked)} className="w-4 h-4 rounded" /><span className="text-gray-300 text-sm">Show on website</span></label>
      </div>
      <div className="flex gap-3 mt-5"><button onClick={() => onSave({...f,id:f.id||Date.now()})} className="btn-primary flex-1 justify-center">Save →</button><button onClick={onClose} className="btn-outline px-4">Cancel</button></div>
    </ModalWrap>
  );
}

function BlogModal({ post, onSave, onClose }) {
  const BLOG_CATEGORIES = ['Career Tips', 'Tech Deep Dives', 'Alumni Stories', 'Interview Prep', 'Industry Trends'];
  const [f, setF] = useState(post || { title:'', excerpt:'', category:'Career Tips', readTime:'5 min', date:new Date().toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}), author:'', authorRole:'', avatar:'', image:'', featured:false, active:true });
  const set = (k,v) => setF(p=>({...p,[k]:v}));
  return (
    <ModalWrap title={post?'Edit Blog Post':'Add Blog Post'} onClose={onClose} wide>
      <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-1">
        <FL label="Title *"><TInput value={f.title} onChange={v=>set('title',v)} placeholder="How to Land Your First Tech Job" /></FL>
        <FL label="Excerpt / Summary *"><TInput value={f.excerpt} onChange={v=>set('excerpt',v)} placeholder="Brief description shown on cards..." rows={2} /></FL>
        <div className="grid grid-cols-2 gap-3">
          <FL label="Category">
            <select value={f.category} onChange={e=>set('category',e.target.value)} className="w-full bg-[#0a0a0a] border border-white/12 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none">
              {BLOG_CATEGORIES.map(c=><option key={c} value={c}>{c}</option>)}
            </select>
          </FL>
          <FL label="Read Time"><TInput value={f.readTime} onChange={v=>set('readTime',v)} placeholder="5 min" /></FL>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <FL label="Publish Date"><TInput value={f.date} onChange={v=>set('date',v)} placeholder="Mar 18, 2026" /></FL>
          <FL label="Author Name"><TInput value={f.author} onChange={v=>set('author',v)} placeholder="Rahul Sharma" /></FL>
        </div>
        <FL label="Author Role"><TInput value={f.authorRole} onChange={v=>set('authorRole',v)} placeholder="SWE @ Google" /></FL>
        <FL label="Cover Image URL"><TInput value={f.image} onChange={v=>set('image',v)} placeholder="https://images.unsplash.com/..." /></FL>
        {f.image && <img src={f.image} alt="" className="w-full h-32 object-cover rounded-xl" onError={e=>e.target.style.display='none'} />}
        <div className="flex gap-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={f.featured} onChange={e=>set('featured',e.target.checked)} className="w-4 h-4 rounded" />
            <span className="text-gray-300 text-sm">Featured post</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={f.active!==false} onChange={e=>set('active',e.target.checked)} className="w-4 h-4 rounded" />
            <span className="text-gray-300 text-sm">Visible on site</span>
          </label>
        </div>
      </div>
      <div className="flex gap-3 mt-5"><button onClick={() => { if(f.title.trim()) onSave({...f,id:f.id||Date.now()}); }} className="btn-primary flex-1 justify-center">Save →</button><button onClick={onClose} className="btn-outline px-4">Cancel</button></div>
    </ModalWrap>
  );
}

function LogoModal({ logo, onSave, onClose }) {
  const [f, setF] = useState(logo || { name:'', logo:'', active:true });
  const set = (k,v) => setF(p=>({...p,[k]:v}));
  return (
    <ModalWrap title={logo?'Edit Logo':'Add Logo'} onClose={onClose}>
      <div className="space-y-4">
        <FL label="Company Name *"><TInput value={f.name} onChange={v=>set('name',v)} placeholder="Google" /></FL>
        <FL label="Logo Image">
          <ImagePicker value={f.logo.startsWith?.('data:') ? f.logo : ''} onChange={v=>set('logo',v)} />
          <p className="text-gray-600 text-xs mt-2 mb-1">Or paste SVG/image URL:</p>
          <TInput value={f.logo.startsWith?.('data:') ? '' : f.logo} onChange={v=>set('logo',v)} placeholder="https://example.com/logo.svg" />
        </FL>
        <label className="flex items-center gap-3 cursor-pointer"><input type="checkbox" checked={f.active} onChange={e=>set('active',e.target.checked)} className="w-4 h-4 rounded" /><span className="text-gray-300 text-sm">Visible in marquee</span></label>
      </div>
      <div className="flex gap-3 mt-5"><button onClick={() => onSave({...f,id:f.id||Date.now()})} className="btn-primary flex-1 justify-center">Save →</button><button onClick={onClose} className="btn-outline px-4">Cancel</button></div>
    </ModalWrap>
  );
}

function CatModal({ cat, onSave, onClose }) {
  const [f, setF] = useState(cat || { name:'', active:true });
  return (
    <ModalWrap title={cat ? 'Edit Category' : 'Add Category'} onClose={onClose}>
      <div className="space-y-4">
        <FL label="Category Name *"><TInput value={f.name} onChange={v=>setF(p=>({...p,name:v}))} placeholder="e.g. Full Stack, Data Science" /></FL>
        <label className="flex items-center gap-3 cursor-pointer">
          <input type="checkbox" checked={f.active} onChange={e=>setF(p=>({...p,active:e.target.checked}))} className="w-4 h-4 rounded" />
          <span className="text-gray-300 text-sm">Active (visible on site)</span>
        </label>
      </div>
      <div className="flex gap-3 mt-5">
        <button onClick={() => { if(f.name.trim()) onSave({...f,id:f.id||Date.now()}); }} className="btn-primary flex-1 justify-center">Save →</button>
        <button onClick={onClose} className="btn-outline px-4">Cancel</button>
      </div>
    </ModalWrap>
  );
}

function SubCatModal({ sc, categories, onSave, onClose }) {
  const TABS = ['Basic Info', 'Tools', 'Curriculum', 'Projects', 'Mentors', 'FAQs & Placement', 'Certification'];
  const [tab, setTab] = useState(0);
  const PHASE_COLORS = [
    'from-blue-500/20 to-blue-600/5', 'from-purple-500/20 to-purple-600/5',
    'from-orange-500/20 to-orange-600/5', 'from-green-500/20 to-green-600/5', 'from-pink-500/20 to-pink-600/5',
  ];
  const blank = { name:'', categoryId:'', active:true, tagline:'', badge:'', duration:'', batchSize:'', level:'Beginner to Advanced', outcomes:[], tools:[], phases:[], projects:[], mentors:[], faqs:[], hiringCompanies:[], certImage:'', certTitle:'Certificate of Excellence', certPartner:'', certPoints:[] };
  const [f, setF] = useState(() => sc ? { ...blank, ...sc, outcomes:sc.outcomes||[], tools:sc.tools||[], phases:sc.phases||[], projects:sc.projects||[], mentors:sc.mentors||[], faqs:sc.faqs||[], hiringCompanies:sc.hiringCompanies||[], certPoints:sc.certPoints||[] } : blank);
  const set = (k,v) => setF(p=>({...p,[k]:v}));
  const addArr = (k,item) => setF(p=>({...p,[k]:[...p[k],item]}));
  const delArr = (k,i) => setF(p=>({...p,[k]:p[k].filter((_,idx)=>idx!==i)}));

  // new-item states
  const [nOut, setNOut] = useState('');
  const [nTool, setNTool] = useState('');
  const [nPhase, setNPhase] = useState({ title:'', duration:'', topics:'' });
  const [nProj, setNProj] = useState({ emoji:'📚', name:'', desc:'', stack:'' });
  const [nMentor, setNMentor] = useState({ name:'', role:'', exp:'', iit:'', avatar:'' });
  const [nFaq, setNFaq] = useState({ q:'', a:'' });
  const [nCo, setNCo] = useState('');
  const [nTest, setNTest] = useState({ name:'', role:'', package:'', before:'', quote:'', avatar:'' });
  const [nCertPoint, setNCertPoint] = useState('');

  const save = () => { if(f.name.trim() && f.categoryId) onSave({...f, id:f.id||Date.now()}); };

  return (
    <ModalWrap title={sc ? `Edit: ${sc.name}` : 'Add Sub Category / Course'} onClose={onClose} wider>
      {/* Tab bar */}
      <div className="flex gap-1 mb-5 overflow-x-auto pb-1 border-b border-white/8 -mx-1 px-1">
        {TABS.map((t,i) => (
          <button key={t} onClick={()=>setTab(i)} className={`flex-shrink-0 text-xs font-bold px-4 py-2 rounded-lg transition-all ${tab===i?'bg-white text-black':'text-gray-400 hover:text-white hover:bg-white/5'}`}>{t}</button>
        ))}
      </div>

      <div className="space-y-4 max-h-[62vh] overflow-y-auto pr-1">

        {/* ── TAB 0: BASIC INFO ── */}
        {tab===0 && <div className="space-y-4">
          <FL label="Select Category *">
            <select value={f.categoryId} onChange={e=>set('categoryId',Number(e.target.value))} className="w-full bg-[#0a0a0a] border border-white/12 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-white/40">
              <option value="">Choose a category…</option>
              {categories.filter(c=>c.active).map(c=><option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </FL>
          <FL label="Course / Sub Category Name *"><TInput value={f.name} onChange={v=>set('name',v)} placeholder="e.g. MERN Stack, Python Basics" /></FL>
          <FL label="Tagline (hero subheading)"><TInput value={f.tagline} onChange={v=>set('tagline',v)} placeholder="Go from zero to developer — build real products, land real jobs." /></FL>
          <div className="grid grid-cols-2 gap-3">
            <FL label="Badge"><TInput value={f.badge} onChange={v=>set('badge',v)} placeholder="IBM Certified Program" /></FL>
            <FL label="Duration"><TInput value={f.duration} onChange={v=>set('duration',v)} placeholder="6 Months" /></FL>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <FL label="Batch Size"><TInput value={f.batchSize} onChange={v=>set('batchSize',v)} placeholder="40 Seats" /></FL>
            <FL label="Level"><TInput value={f.level} onChange={v=>set('level',v)} placeholder="Beginner to Advanced" /></FL>
          </div>
          <FL label="Key Outcomes (press Enter or Add)">
            <div className="flex gap-2 mb-2">
              <input value={nOut} onChange={e=>setNOut(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'){e.preventDefault();if(nOut.trim()){addArr('outcomes',nOut.trim());setNOut('');}}}}
                placeholder="e.g. Average CTC 14–28 LPA" className="flex-1 bg-[#0a0a0a] border border-white/12 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none" />
              <button type="button" onClick={()=>{if(nOut.trim()){addArr('outcomes',nOut.trim());setNOut('');}}} className="btn-primary text-xs px-3">Add</button>
            </div>
            <div className="space-y-1.5">
              {f.outcomes.map((o,i)=>(
                <div key={i} className="flex items-center gap-2 bg-white/3 rounded-lg px-3 py-2">
                  <span className="flex-1 text-gray-300 text-xs">{o}</span>
                  <button onClick={()=>delArr('outcomes',i)} className="text-gray-600 hover:text-red-400"><X className="w-3 h-3"/></button>
                </div>
              ))}
            </div>
          </FL>
          <label className="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" checked={f.active} onChange={e=>set('active',e.target.checked)} className="w-4 h-4 rounded"/>
            <span className="text-gray-300 text-sm">Active (visible on site)</span>
          </label>
        </div>}

        {/* ── TAB 1: TOOLS ── */}
        {tab===1 && <div className="space-y-4">
          <FL label="Technologies & Tools (press Enter or Add)">
            <div className="flex gap-2 mb-3">
              <input value={nTool} onChange={e=>setNTool(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'){e.preventDefault();if(nTool.trim()){addArr('tools',nTool.trim());setNTool('');}}}}
                placeholder="e.g. React, Node.js, Python" className="flex-1 bg-[#0a0a0a] border border-white/12 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none"/>
              <button type="button" onClick={()=>{if(nTool.trim()){addArr('tools',nTool.trim());setNTool('');}}} className="btn-primary text-xs px-3">Add</button>
            </div>
            <div className="flex flex-wrap gap-2">
              {f.tools.map((t,i)=>(
                <span key={i} className="flex items-center gap-1.5 bg-white/5 border border-white/10 text-gray-300 text-xs px-3 py-1.5 rounded-lg">
                  {t}<button onClick={()=>delArr('tools',i)} className="ml-0.5 text-gray-500 hover:text-red-400"><X className="w-3 h-3"/></button>
                </span>
              ))}
              {f.tools.length===0 && <p className="text-gray-600 text-xs">No tools added yet.</p>}
            </div>
          </FL>
        </div>}

        {/* ── TAB 2: CURRICULUM ── */}
        {tab===2 && <div className="space-y-5">
          <div className="bg-white/3 border border-white/8 rounded-xl p-4 space-y-3">
            <p className="text-white font-bold text-xs uppercase tracking-widest">Add Phase</p>
            <div className="grid grid-cols-2 gap-3">
              <FL label="Phase Title *"><TInput value={nPhase.title} onChange={v=>setNPhase(p=>({...p,title:v}))} placeholder="Foundation"/></FL>
              <FL label="Duration"><TInput value={nPhase.duration} onChange={v=>setNPhase(p=>({...p,duration:v}))} placeholder="3 weeks"/></FL>
            </div>
            <FL label="Topics (comma-separated)"><TInput value={nPhase.topics} onChange={v=>setNPhase(p=>({...p,topics:v}))} placeholder="HTML5, CSS3, JavaScript, Git"/></FL>
            <button type="button" onClick={()=>{
              if(nPhase.title.trim()){
                const idx = f.phases.length;
                addArr('phases',{ id:Date.now(), phase:String(idx+1).padStart(2,'0'), title:nPhase.title.trim(), duration:nPhase.duration, color:PHASE_COLORS[idx%PHASE_COLORS.length], topics:nPhase.topics.split(',').map(t=>t.trim()).filter(Boolean) });
                setNPhase({title:'',duration:'',topics:''});
              }}} className="btn-primary text-xs px-4">+ Add Phase</button>
          </div>
          <div className="space-y-3">
            {f.phases.map((p,i)=>(
              <div key={p.id||i} className="bg-[#0a0a0a] border border-white/8 rounded-xl p-4">
                <div className="flex items-start justify-between mb-2">
                  <div><span className="text-xs text-gray-500 mr-2">Phase {p.phase}</span><span className="text-white font-bold text-sm">{p.title}</span><span className="text-gray-500 text-xs ml-2">· {p.duration}</span></div>
                  <button onClick={()=>delArr('phases',i)} className="text-gray-600 hover:text-red-400"><Trash2 className="w-4 h-4"/></button>
                </div>
                <div className="flex flex-wrap gap-1.5">{p.topics.map((t,j)=><span key={j} className="text-[10px] bg-white/5 border border-white/8 text-gray-400 px-2 py-1 rounded">{t}</span>)}</div>
              </div>
            ))}
            {f.phases.length===0 && <p className="text-gray-600 text-sm text-center py-4">No phases yet. Add a phase above.</p>}
          </div>
        </div>}

        {/* ── TAB 3: PROJECTS ── */}
        {tab===3 && <div className="space-y-5">
          <div className="bg-white/3 border border-white/8 rounded-xl p-4 space-y-3">
            <p className="text-white font-bold text-xs uppercase tracking-widest">Add Project</p>
            <div className="grid grid-cols-4 gap-3">
              <FL label="Emoji"><TInput value={nProj.emoji} onChange={v=>setNProj(p=>({...p,emoji:v}))} placeholder="🚀"/></FL>
              <div className="col-span-3"><FL label="Project Name *"><TInput value={nProj.name} onChange={v=>setNProj(p=>({...p,name:v}))} placeholder="E-Commerce Platform"/></FL></div>
            </div>
            <FL label="Description"><TInput value={nProj.desc} onChange={v=>setNProj(p=>({...p,desc:v}))} placeholder="What this project does and what makes it impressive…" rows={2}/></FL>
            <FL label="Tech Stack (comma-separated)"><TInput value={nProj.stack} onChange={v=>setNProj(p=>({...p,stack:v}))} placeholder="React, Node.js, MongoDB"/></FL>
            <button type="button" onClick={()=>{
              if(nProj.name.trim()){
                addArr('projects',{ id:Date.now(), emoji:nProj.emoji||'📚', name:nProj.name.trim(), desc:nProj.desc, stack:nProj.stack.split(',').map(s=>s.trim()).filter(Boolean) });
                setNProj({emoji:'📚',name:'',desc:'',stack:''});
              }}} className="btn-primary text-xs px-4">+ Add Project</button>
          </div>
          <div className="space-y-3">
            {f.projects.map((p,i)=>(
              <div key={p.id||i} className="bg-[#0a0a0a] border border-white/8 rounded-xl p-4 flex items-start gap-3">
                <span className="text-2xl">{p.emoji}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-white font-bold text-sm">{p.name}</p>
                  <p className="text-gray-500 text-xs mt-0.5">{p.desc}</p>
                  <div className="flex flex-wrap gap-1 mt-2">{p.stack.map((s,j)=><span key={j} className="text-[10px] bg-white/5 border border-white/8 text-gray-400 px-2 py-0.5 rounded">{s}</span>)}</div>
                </div>
                <button onClick={()=>delArr('projects',i)} className="text-gray-600 hover:text-red-400 flex-shrink-0"><Trash2 className="w-4 h-4"/></button>
              </div>
            ))}
            {f.projects.length===0 && <p className="text-gray-600 text-sm text-center py-4">No projects yet.</p>}
          </div>
        </div>}

        {/* ── TAB 4: MENTORS ── */}
        {tab===4 && <div className="space-y-5">
          <div className="bg-white/3 border border-white/8 rounded-xl p-4 space-y-3">
            <p className="text-white font-bold text-xs uppercase tracking-widest">Add Mentor</p>
            <div className="grid grid-cols-2 gap-3">
              <FL label="Name *"><TInput value={nMentor.name} onChange={v=>setNMentor(p=>({...p,name:v}))} placeholder="Rohit Verma"/></FL>
              <FL label="Role & Company"><TInput value={nMentor.role} onChange={v=>setNMentor(p=>({...p,role:v}))} placeholder="SWE @ Google"/></FL>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <FL label="Experience"><TInput value={nMentor.exp} onChange={v=>setNMentor(p=>({...p,exp:v}))} placeholder="9 years"/></FL>
              <FL label="IIT / College"><TInput value={nMentor.iit} onChange={v=>setNMentor(p=>({...p,iit:v}))} placeholder="IIT Bombay"/></FL>
            </div>
            <FL label="Avatar URL (optional)"><TInput value={nMentor.avatar} onChange={v=>setNMentor(p=>({...p,avatar:v}))} placeholder="https://i.pravatar.cc/80?img=11"/></FL>
            <button type="button" onClick={()=>{
              if(nMentor.name.trim()){
                addArr('mentors',{id:Date.now(),...nMentor});
                setNMentor({name:'',role:'',exp:'',iit:'',avatar:''});
              }}} className="btn-primary text-xs px-4">+ Add Mentor</button>
          </div>
          <div className="space-y-3">
            {f.mentors.map((m,i)=>(
              <div key={m.id||i} className="bg-[#0a0a0a] border border-white/8 rounded-xl p-4 flex items-center gap-3">
                <div className="w-10 h-10 bg-white/10 rounded-full overflow-hidden flex items-center justify-center flex-shrink-0">
                  {m.avatar ? <img src={m.avatar} alt={m.name} className="w-full h-full object-cover" onError={e=>e.target.style.display='none'}/> : <span className="text-white font-bold text-sm">{m.name?.[0]}</span>}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white font-bold text-sm">{m.name}</p>
                  <p className="text-gray-500 text-xs">{m.role} · {m.iit} · {m.exp}</p>
                </div>
                <button onClick={()=>delArr('mentors',i)} className="text-gray-600 hover:text-red-400 flex-shrink-0"><Trash2 className="w-4 h-4"/></button>
              </div>
            ))}
            {f.mentors.length===0 && <p className="text-gray-600 text-sm text-center py-4">No mentors yet.</p>}
          </div>
        </div>}

        {/* ── TAB 5: FAQs & PLACEMENT ── */}
        {tab===5 && <div className="space-y-6">
          {/* Testimonials */}
          <div>
            <p className="text-white font-bold text-xs uppercase tracking-widest mb-3">Success Stories / Testimonials</p>
            <div className="bg-white/3 border border-white/8 rounded-xl p-4 space-y-3 mb-3">
              <div className="grid grid-cols-2 gap-3">
                <FL label="Student Name *"><TInput value={nTest.name} onChange={v=>setNTest(p=>({...p,name:v}))} placeholder="Aarav Singh"/></FL>
                <FL label="Role & Company"><TInput value={nTest.role} onChange={v=>setNTest(p=>({...p,role:v}))} placeholder="SWE @ Google"/></FL>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <FL label="Package (CTC)"><TInput value={nTest.package} onChange={v=>setNTest(p=>({...p,package:v}))} placeholder="28 LPA"/></FL>
                <FL label="Previously (Before)"><TInput value={nTest.before} onChange={v=>setNTest(p=>({...p,before:v}))} placeholder="BCA Graduate"/></FL>
              </div>
              <FL label="Quote *"><TInput value={nTest.quote} onChange={v=>setNTest(p=>({...p,quote:v}))} placeholder="What the student said about the program…" rows={2}/></FL>
              <FL label="Avatar URL (optional)"><TInput value={nTest.avatar} onChange={v=>setNTest(p=>({...p,avatar:v}))} placeholder="https://i.pravatar.cc/80?img=12"/></FL>
              <button type="button" onClick={()=>{
                if(nTest.name.trim()&&nTest.quote.trim()){
                  addArr('testimonials',{id:Date.now(),...nTest});
                  setNTest({name:'',role:'',package:'',before:'',quote:'',avatar:''});
                }}} className="btn-primary text-xs px-4">+ Add Testimonial</button>
            </div>
            <div className="space-y-2">
              {f.testimonials?.map((t,i)=>(
                <div key={t.id||i} className="bg-[#0a0a0a] border border-white/8 rounded-xl p-4 flex items-start gap-3">
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-bold text-xs">{t.name} <span className="text-gray-500 font-normal">· {t.role} · {t.package}</span></p>
                    <p className="text-gray-400 text-xs mt-1 italic">"{t.quote}"</p>
                  </div>
                  <button onClick={()=>delArr('testimonials',i)} className="text-gray-600 hover:text-red-400 flex-shrink-0"><Trash2 className="w-4 h-4"/></button>
                </div>
              ))}
              {(!f.testimonials||f.testimonials.length===0) && <p className="text-gray-600 text-sm text-center py-2">No testimonials yet.</p>}
            </div>
          </div>
          {/* FAQs */}
          <div>
            <p className="text-white font-bold text-xs uppercase tracking-widest mb-3">FAQs</p>
            <div className="bg-white/3 border border-white/8 rounded-xl p-4 space-y-3 mb-3">
              <FL label="Question *"><TInput value={nFaq.q} onChange={v=>setNFaq(p=>({...p,q:v}))} placeholder="Do I need prior experience?"/></FL>
              <FL label="Answer *"><TInput value={nFaq.a} onChange={v=>setNFaq(p=>({...p,a:v}))} placeholder="No prior experience needed…" rows={2}/></FL>
              <button type="button" onClick={()=>{
                if(nFaq.q.trim()&&nFaq.a.trim()){
                  addArr('faqs',{id:Date.now(),...nFaq});
                  setNFaq({q:'',a:''});
                }}} className="btn-primary text-xs px-4">+ Add FAQ</button>
            </div>
            <div className="space-y-2">
              {f.faqs.map((faq,i)=>(
                <div key={faq.id||i} className="bg-[#0a0a0a] border border-white/8 rounded-xl p-4 flex items-start gap-3">
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-semibold text-xs mb-1">{faq.q}</p>
                    <p className="text-gray-500 text-xs">{faq.a}</p>
                  </div>
                  <button onClick={()=>delArr('faqs',i)} className="text-gray-600 hover:text-red-400 flex-shrink-0"><Trash2 className="w-4 h-4"/></button>
                </div>
              ))}
              {f.faqs.length===0 && <p className="text-gray-600 text-sm text-center py-2">No FAQs yet.</p>}
            </div>
          </div>
          {/* Hiring Companies */}
          <div>
            <p className="text-white font-bold text-xs uppercase tracking-widest mb-3">Hiring Companies</p>
            <div className="flex gap-2 mb-3">
              <input value={nCo} onChange={e=>setNCo(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'){e.preventDefault();if(nCo.trim()){addArr('hiringCompanies',nCo.trim());setNCo('');}}}}
                placeholder="e.g. Google, Microsoft, Amazon" className="flex-1 bg-[#0a0a0a] border border-white/12 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none"/>
              <button type="button" onClick={()=>{if(nCo.trim()){addArr('hiringCompanies',nCo.trim());setNCo('');}}} className="btn-primary text-xs px-3">Add</button>
            </div>
            <div className="flex flex-wrap gap-2">
              {f.hiringCompanies.map((c,i)=>(
                <span key={i} className="flex items-center gap-1.5 bg-white/5 border border-white/10 text-gray-300 text-xs px-3 py-1.5 rounded-lg">
                  {c}<button onClick={()=>delArr('hiringCompanies',i)} className="ml-0.5 text-gray-500 hover:text-red-400"><X className="w-3 h-3"/></button>
                </span>
              ))}
              {f.hiringCompanies.length===0 && <p className="text-gray-600 text-xs">No companies added yet.</p>}
            </div>
          </div>
        </div>}

        {/* ── TAB 6: CERTIFICATION ── */}
        {tab===6 && <div className="space-y-5">
          <div className="bg-white/3 border border-white/8 rounded-xl p-4 space-y-4">
            <p className="text-white font-bold text-xs uppercase tracking-widest">Certificate Details</p>
            <FL label="Certificate Title"><TInput value={f.certTitle} onChange={v=>set('certTitle',v)} placeholder="Certificate of Excellence"/></FL>
            <FL label="Issuing Partner / Co-brand"><TInput value={f.certPartner} onChange={v=>set('certPartner',v)} placeholder="e.g. IBM Certified Program, Microsoft Partner"/></FL>
            <FL label="Certificate Highlights (press Enter or Add)">
              <div className="flex gap-2 mb-2">
                <input value={nCertPoint} onChange={e=>setNCertPoint(e.target.value)}
                  onKeyDown={e=>{if(e.key==='Enter'){e.preventDefault();if(nCertPoint.trim()){addArr('certPoints',nCertPoint.trim());setNCertPoint('');}}}}
                  placeholder="e.g. Recognized by 450+ companies" className="flex-1 bg-[#0a0a0a] border border-white/12 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none"/>
                <button type="button" onClick={()=>{if(nCertPoint.trim()){addArr('certPoints',nCertPoint.trim());setNCertPoint('');}}} className="btn-primary text-xs px-3">Add</button>
              </div>
              <div className="space-y-1.5">
                {f.certPoints.map((p,i)=>(
                  <div key={i} className="flex items-center gap-2 bg-white/3 rounded-lg px-3 py-2">
                    <span className="flex-1 text-gray-300 text-xs">{p}</span>
                    <button onClick={()=>delArr('certPoints',i)} className="text-gray-600 hover:text-red-400"><X className="w-3 h-3"/></button>
                  </div>
                ))}
                {f.certPoints.length===0 && <p className="text-gray-600 text-xs">No highlights yet.</p>}
              </div>
            </FL>
          </div>

          {/* Image Upload */}
          <div className="bg-white/3 border border-white/8 rounded-xl p-4 space-y-3">
            <p className="text-white font-bold text-xs uppercase tracking-widest">Certificate Image</p>
            <p className="text-gray-500 text-xs">Upload your certificate design (PNG/JPG/WEBP). Will be displayed on the course page.</p>
            <label className="flex flex-col items-center justify-center gap-3 border-2 border-dashed border-white/15 rounded-xl p-6 cursor-pointer hover:border-white/30 transition-colors group">
              {f.certImage ? (
                <img src={f.certImage} alt="Certificate preview" className="max-h-40 object-contain rounded-xl"/>
              ) : (
                <>
                  <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center group-hover:bg-white/10 transition-colors">
                    <Image className="w-6 h-6 text-gray-400"/>
                  </div>
                  <p className="text-gray-400 text-xs text-center">Click to upload certificate image<br/><span className="text-gray-600">PNG, JPG, WEBP up to 2MB</span></p>
                </>
              )}
              <input type="file" accept="image/*" className="hidden" onChange={e=>{
                const file = e.target.files?.[0];
                if(!file) return;
                if(file.size > 2*1024*1024){ alert('Image must be under 2MB'); return; }
                const reader = new FileReader();
                reader.onload = ev => set('certImage', ev.target.result);
                reader.readAsDataURL(file);
              }}/>
            </label>
            {f.certImage && (
              <button type="button" onClick={()=>set('certImage','')} className="text-xs text-red-400 hover:text-red-300 flex items-center gap-1.5">
                <X className="w-3 h-3"/> Remove image
              </button>
            )}
          </div>
        </div>}

      </div>

      <div className="flex gap-3 mt-5 pt-5 border-t border-white/8">
        <button onClick={save} className="btn-primary flex-1 justify-center">Save Sub Category →</button>
        <button onClick={onClose} className="btn-outline px-4">Cancel</button>
      </div>
    </ModalWrap>
  );
}
