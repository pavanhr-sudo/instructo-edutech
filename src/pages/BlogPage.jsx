import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Clock, Search, BookOpen } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const BLOG_KEY = 'instructo_blog';

const defaultPosts = [
  { id: 1, title: 'From ₹3 LPA to ₹24 LPA: What Actually Changed', excerpt: "Rahul was in a BPO job, applying to 50 companies a week with zero callbacks. Here's the exact 6-month journey that ended with a Google offer.", category: 'Alumni Stories', readTime: '5 min', date: 'Mar 18, 2026', author: 'Rahul Sharma', authorRole: 'SWE @ Google', avatar: 'https://i.pravatar.cc/40?img=11', image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&auto=format&fit=crop', featured: true, active: true },
  { id: 2, title: 'The React Skills That Actually Get You Hired in 2026', excerpt: 'Not just hooks and useState. The senior devs reviewing your code are looking for something completely different.', category: 'Tech Deep Dives', readTime: '7 min', date: 'Mar 15, 2026', author: 'Meera Patel', authorRole: 'Tech Lead @ Flipkart', avatar: 'https://i.pravatar.cc/40?img=5', image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&auto=format&fit=crop', featured: false, active: true },
  { id: 3, title: 'How to Answer "Tell Me About Yourself" Without Sounding Scripted', excerpt: "The question every interviewer asks. The answer 90% of candidates get wrong. Here's the 3-part framework that works.", category: 'Interview Prep', readTime: '4 min', date: 'Mar 12, 2026', author: 'Kiran Joshi', authorRole: 'Ex-Amazon, Career Coach', avatar: 'https://i.pravatar.cc/40?img=33', image: 'https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=600&auto=format&fit=crop', featured: false, active: true },
  { id: 4, title: 'Is Generative AI Going to Replace Software Engineers?', excerpt: 'The honest answer — from someone who builds AI tools for a living.', category: 'Industry Trends', readTime: '6 min', date: 'Mar 9, 2026', author: 'Dr. Aisha Kapoor', authorRole: 'Data Scientist @ Microsoft', avatar: 'https://i.pravatar.cc/40?img=25', image: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&auto=format&fit=crop', featured: false, active: true },
  { id: 5, title: '5 Mistakes Freshers Make When Applying to Tech Jobs', excerpt: 'We reviewed 500+ student resumes and applications. These are the patterns that keep people from getting callbacks.', category: 'Career Tips', readTime: '5 min', date: 'Mar 6, 2026', author: 'Instructo Team', authorRole: 'Placement Team', avatar: 'https://i.pravatar.cc/40?img=60', image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=600&auto=format&fit=crop', featured: false, active: true },
  { id: 6, title: "What is System Design? A Beginner-Friendly Breakdown", excerpt: "If you're aiming for mid to senior roles, you will face system design. Here's what it actually is — without the jargon.", category: 'Interview Prep', readTime: '8 min', date: 'Mar 2, 2026', author: 'Rohit Verma', authorRole: 'SWE @ Google', avatar: 'https://i.pravatar.cc/40?img=11', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&auto=format&fit=crop', featured: false, active: true },
];

function loadPosts() {
  try {
    const stored = JSON.parse(localStorage.getItem(BLOG_KEY) || '[]');
    return (stored.length ? stored : defaultPosts).filter(p => p.active !== false);
  } catch { return defaultPosts; }
}

const ALL_CATEGORIES = ['All', 'Career Tips', 'Tech Deep Dives', 'Alumni Stories', 'Interview Prep', 'Industry Trends'];

export default function BlogPage() {
  const [posts, setPosts] = useState(loadPosts);
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');

  useEffect(() => {
    const refresh = () => setPosts(loadPosts());
    window.addEventListener('instructo:data', refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener('instructo:data', refresh);
      window.removeEventListener('storage', refresh);
    };
  }, []);

  const filtered = posts.filter(p => {
    const matchesCat = activeCategory === 'All' || p.category === activeCategory;
    const matchesSearch = !search || p.title.toLowerCase().includes(search.toLowerCase()) || p.excerpt.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const featured = filtered.find(p => p.featured);
  const rest = filtered.filter(p => !p.featured);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Header />

      {/* Hero */}
      <section className="pt-28 pb-12 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-white text-sm mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
          <div className="section-tag">Blog & Resources</div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
            Real talk about<br /><span className="gradient-text">tech careers.</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-xl mb-8">
            No fluffy advice. No generic tips. Stories, guides, and insights from people who have actually built careers in tech.
          </p>
          <div className="relative max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input type="text" placeholder="Search articles..." value={search} onChange={e => setSearch(e.target.value)}
              className="w-full bg-[#111] border border-white/12 rounded-xl pl-11 pr-4 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-white/30 transition-colors" />
          </div>
        </div>
      </section>

      {/* Category tabs */}
      <div className="sticky top-16 z-40 bg-[#0a0a0a]/95 backdrop-blur-md border-b border-white/5 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2">
            {ALL_CATEGORIES.map(c => (
              <button key={c} onClick={() => setActiveCategory(c)}
                className={`text-xs px-4 py-2 rounded-full border transition-all font-medium ${
                  activeCategory === c ? 'bg-white text-black border-white' : 'border-white/15 text-gray-400 hover:border-white/30 hover:text-white'
                }`}>
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Featured post */}
        {featured && activeCategory === 'All' && !search && (
          <div className="mb-12">
            <p className="text-gray-500 text-xs uppercase tracking-widest font-semibold mb-4">Featured</p>
            <div className="grid lg:grid-cols-2 gap-8 bg-[#111] border border-white/10 rounded-2xl overflow-hidden hover:border-white/20 transition-all">
              {featured.image && <img src={featured.image} alt={featured.title} className="w-full h-64 lg:h-full object-cover" />}
              <div className="p-8 flex flex-col justify-center">
                <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/5 text-gray-400 border border-white/10 w-fit mb-4">
                  {featured.category}
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-3 leading-tight">{featured.title}</h2>
                <p className="text-gray-400 text-sm leading-relaxed mb-5">{featured.excerpt}</p>
                <div className="flex items-center gap-3 mb-6">
                  {featured.avatar && <img src={featured.avatar} alt={featured.author} className="w-8 h-8 rounded-full border border-white/10" />}
                  <div>
                    <p className="text-white text-xs font-bold">{featured.author}</p>
                    <p className="text-gray-500 text-[10px]">{featured.authorRole}</p>
                  </div>
                  <span className="ml-auto flex items-center gap-1 text-gray-500 text-xs"><Clock className="w-3 h-3" />{featured.readTime} read</span>
                </div>
                <a href="#" className="btn-primary self-start text-sm">Read Article →</a>
              </div>
            </div>
          </div>
        )}

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {(featured && activeCategory === 'All' && !search ? rest : filtered).map(post => (
              <article key={post.id} className="bg-[#111] border border-white/8 rounded-2xl overflow-hidden hover:border-white/20 transition-all flex flex-col">
                {post.image && <img src={post.image} alt={post.title} className="w-full h-44 object-cover" />}
                <div className="p-5 flex flex-col flex-1">
                  <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/5 text-gray-400 border border-white/10 w-fit mb-3">
                    {post.category}
                  </span>
                  <h3 className="text-white font-extrabold text-base leading-snug mb-2">{post.title}</h3>
                  <p className="text-gray-500 text-xs leading-relaxed mb-4 flex-1">{post.excerpt}</p>
                  <div className="flex items-center gap-2 pt-3 border-t border-white/5">
                    {post.avatar && <img src={post.avatar} alt={post.author} className="w-7 h-7 rounded-full border border-white/10" />}
                    <div className="flex-1">
                      <p className="text-white text-xs font-semibold">{post.author}</p>
                      <p className="text-gray-600 text-[10px]">{post.date}</p>
                    </div>
                    <span className="flex items-center gap-1 text-gray-500 text-[10px]"><Clock className="w-3 h-3" />{post.readTime}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <BookOpen className="w-10 h-10 text-gray-600 mx-auto mb-3" />
            <p className="text-gray-500">No articles found{search ? ` for "${search}"` : ''}.</p>
          </div>
        )}
      </div>

      {/* Newsletter CTA */}
      <div className="bg-[#050505] border-t border-white/5 py-16">
        <div className="max-w-2xl mx-auto text-center px-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">Get career advice in your inbox</h2>
          <p className="text-gray-400 text-sm mb-6">Every week, one practical insight. No fluff, no spam.</p>
          <div className="flex gap-3 max-w-md mx-auto">
            <input type="email" placeholder="you@email.com"
              className="flex-1 bg-[#111] border border-white/12 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-white/30 transition-colors" />
            <button className="btn-primary whitespace-nowrap">Subscribe →</button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
