import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, ChevronLeft, ChevronRight } from 'lucide-react';
import { subscribeCollection, CATS_COL, SUBS_COL } from '../firebase';

// Emoji map for category names
const EMOJI_MAP = {
  'full stack': '💻', 'data science': '📊', 'ai': '🤖', 'ml': '🤖',
  'cloud': '☁️', 'devops': '⚙️', 'security': '🔒', 'cyber': '🛡️',
  'ui/ux': '🎨', 'design': '🎨', 'product': '🗂️', 'mobile': '📱',
  'blockchain': '🔗', 'web3': '🔗', 'java': '☕',
};
const getEmoji = (name = '') => {
  const lower = name.toLowerCase();
  for (const [k, v] of Object.entries(EMOJI_MAP)) {
    if (lower.includes(k)) return v;
  }
  return '📚';
};

function SubCatCard({ sub, categoryName }) {
  const slug = (sub.name || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  return (
    <div className="flex-shrink-0 w-64 sm:w-72 bg-[#111] border border-white/8 rounded-2xl p-6 flex flex-col gap-4 card-hover hover:border-white/25 group snap-start">
      <div className="flex items-start justify-between">
        <span className="text-3xl">{getEmoji(sub.name || categoryName)}</span>
        <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/8 text-gray-300 border border-white/10">
          {categoryName}
        </span>
      </div>
      <div className="flex-1">
        <h4 className="text-white font-bold text-[15px] leading-snug mb-1.5 group-hover:text-gray-100">{sub.name}</h4>
        {sub.tagline && <p className="text-gray-400 text-xs leading-relaxed line-clamp-2">{sub.tagline}</p>}
      </div>
      <div className="flex items-center gap-3 text-xs text-gray-600">
        {sub.duration && <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{sub.duration}</span>}
        {sub.level && <><span>·</span><span>{sub.level}</span></>}
      </div>
      <Link
        to={`/program/${slug}`}
        className="w-full text-center text-xs font-bold px-4 py-2.5 rounded-xl transition-all bg-white text-black hover:bg-gray-100"
      >
        View Program →
      </Link>
    </div>
  );
}

export default function Programs() {
  const [allCats, setAllCats] = useState([]);
  const [allSubs, setAllSubs] = useState([]);
  const [activeTabId, setActiveTabId] = useState(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    // subscribeCollection fires immediately with localStorage data, then updates live
    const unsubCats = subscribeCollection(CATS_COL, (items) => {
      setAllCats(items);
      setActiveTabId((prev) => {
        const active = items.filter(c => c.active);
        if (active.find(c => c.id === prev)) return prev;
        return active[0]?.id ?? null;
      });
    });
    const unsubSubs = subscribeCollection(SUBS_COL, setAllSubs);
    return () => { unsubCats(); unsubSubs(); };
  }, []);

  const scroll = (dir) => {
    scrollRef.current?.scrollBy({ left: dir * 300, behavior: 'smooth' });
  };

  const categories = allCats.filter(c => c.active);
  const subCategories = allSubs.filter(s => s.active);
  const activeTab = categories.find(c => c.id === activeTabId) ?? categories[0] ?? null;
  const cards = activeTab ? subCategories.filter(s => s.categoryId === activeTab.id) : [];

  return (
    <section id="programs" className="py-14 md:py-20 bg-[#050505] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="section-tag">Programs</div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
              Our Programs
            </h2>
          </div>
          <Link to="/contact" className="btn-outline self-start sm:self-auto text-sm">
            Get Career Roadmap →
          </Link>
        </div>

        {categories.length === 0 ? (
          <div className="py-16 text-center border border-dashed border-white/10 rounded-2xl">
            <p className="text-gray-500 text-sm">Programs coming soon. <Link to="/contact" className="text-white underline">Contact us</Link> for details.</p>
          </div>
        ) : (
          <>
            {/* Category Tabs — horizontally scrollable on mobile */}
            <div
              className="flex gap-2 sm:gap-3 mb-6 sm:mb-8 overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    setActiveTabId(cat.id);
                    if (scrollRef.current) scrollRef.current.scrollLeft = 0;
                  }}
                  className={`flex-shrink-0 flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-sm font-semibold transition-all border ${
                    (activeTab?.id ?? null) === cat.id
                      ? 'bg-white text-black border-white shadow-lg'
                      : 'bg-transparent border-white/15 text-gray-400 hover:border-white/40 hover:text-white'
                  }`}
                >
                  <span>{getEmoji(cat.name)}</span>
                  {cat.name}
                </button>
              ))}
            </div>

            {/* Horizontal scroll cards */}
            <div className="relative">
              <button
                onClick={() => scroll(-1)}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-5 z-10 w-10 h-10 bg-[#1a1a1a] border border-white/15 rounded-full hidden md:flex items-center justify-center text-white hover:border-white/40 transition-all shadow-xl"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => scroll(1)}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-5 z-10 w-10 h-10 bg-[#1a1a1a] border border-white/15 rounded-full hidden md:flex items-center justify-center text-white hover:border-white/40 transition-all shadow-xl"
              >
                <ChevronRight className="w-4 h-4" />
              </button>

              <div
                ref={scrollRef}
                className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                {cards.length > 0 ? (
                  cards.map((sub) => (
                    <SubCatCard key={sub.id} sub={sub} categoryName={activeTab?.name ?? ''} />
                  ))
                ) : (
                  <div className="flex-shrink-0 w-72 bg-[#111] border border-dashed border-white/12 rounded-2xl p-8 flex items-center justify-center">
                    <p className="text-gray-500 text-sm text-center">No programs added yet for this category.</p>
                  </div>
                )}
                {/* See all card */}
                <Link
                  to="/contact"
                  className="flex-shrink-0 w-52 bg-[#0d0d0d] border border-dashed border-white/12 rounded-2xl p-6 flex flex-col items-center justify-center gap-3 snap-start hover:border-white/30 transition-colors group"
                >
                  <div className="w-12 h-12 border border-white/15 rounded-full flex items-center justify-center group-hover:border-white/40 transition-colors">
                    <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                  </div>
                  <p className="text-gray-500 text-sm text-center font-medium group-hover:text-gray-300 transition-colors">Browse all programs</p>
                </Link>
              </div>
            </div>
          </>
        )}

        {/* Bottom strip */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#111] border border-white/8 rounded-2xl px-6 py-5">
          <div>
            <p className="text-white font-bold text-sm">Not sure which track is right for you?</p>
            <p className="text-gray-500 text-xs mt-0.5">Our counsellors have helped 12,000+ students find their perfect fit.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/contact" className="btn-outline text-xs px-4 py-2">Talk to a Mentor →</Link>
            <Link to="/contact" className="btn-primary text-xs px-4 py-2">See If You Qualify →</Link>
          </div>
        </div>

      </div>
    </section>
  );
}
