import { useState, useEffect, useRef } from 'react';
import { Menu, X, ChevronDown, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { subscribeCollection, loadCachedCollection, CATS_COL, SUBS_COL } from '../firebase';

// Build filtered menuData from raw arrays
function buildMenuData(cats, subs) {
  return {
    categories: (cats || []).filter(c => c.active),
    subCategories: (subs || []).filter(s => s.active),
  };
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [coursesOpen, setCoursesOpen] = useState(false);
  const [mobileCourseStep, setMobileCourseStep] = useState(null);
  const megaRef = useRef(null);

  // Initialise from localStorage cache for instant render, then Firestore updates in real time
  const [allCats, setAllCats] = useState(() => loadCachedCollection(CATS_COL));
  const [allSubs, setAllSubs] = useState(() => loadCachedCollection(SUBS_COL));
  const menuData = buildMenuData(allCats, allSubs);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mega-menu when clicking outside
  useEffect(() => {
    if (!coursesOpen) return;
    const handler = (e) => {
      if (megaRef.current && !megaRef.current.contains(e.target)) setCoursesOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [coursesOpen]);

  // Firestore real-time listeners (auto-fallback to localStorage if not configured)
  useEffect(() => {
    const unsubCats = subscribeCollection(CATS_COL, setAllCats);
    const unsubSubs = subscribeCollection(SUBS_COL, setAllSubs);
    return () => { unsubCats(); unsubSubs(); };
  }, []);

  // Same-tab CustomEvent fallback (from admin saves when Firestore isn't used)
  useEffect(() => {
    const onCustom = () => {
      setAllCats(loadCachedCollection(CATS_COL));
      setAllSubs(loadCachedCollection(SUBS_COL));
    };
    const onStorage = (e) => {
      if (!e.key || e.key === 'instructo_categories' || e.key === 'instructo_subcategories') onCustom();
    };
    const onVisible = () => { if (document.visibilityState === 'visible') onCustom(); };
    window.addEventListener('instructo:data', onCustom);
    window.addEventListener('storage', onStorage);
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      window.removeEventListener('instructo:data', onCustom);
      window.removeEventListener('storage', onStorage);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, []);

  const closeMobile = () => { setMobileOpen(false); setMobileCourseStep(null); };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-black/95 backdrop-blur-md border-b border-white/5' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">

            {/* LEFT: hamburger (mobile) + logo + courses button (desktop) */}
            <div className="flex items-center gap-2.5">
              {/* Hamburger — mobile only */}
              <button
                className="md:hidden p-1.5 -ml-1 text-gray-300 hover:text-white"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Menu"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>

              {/* Logo */}
              <Link to="/" onClick={closeMobile}>
                <img src="/logo.webp" alt="Instructo Edutech" className="h-11 w-auto object-contain" />
              </Link>

              {/* Courses mega-menu button — desktop only */}
              <div ref={megaRef} className="relative hidden md:block ml-1">
                <button
                  onClick={() => setCoursesOpen(o => !o)}
                  className={`flex items-center gap-1.5 text-sm font-bold px-4 py-2 rounded-lg transition-all ${coursesOpen ? 'bg-white text-black' : 'bg-white text-black hover:bg-gray-100'}`}
                >
                  Courses <ChevronDown className={`w-3.5 h-3.5 transition-transform ${coursesOpen ? 'rotate-180' : ''}`} />
                </button>

                {coursesOpen && (
                  <div className="absolute top-full left-0 mt-2 bg-[#111] border border-white/10 rounded-2xl shadow-2xl overflow-hidden z-50"
                    style={{ width: menuData.categories.length ? Math.min(menuData.categories.length, 4) * 200 + 'px' : '320px', minWidth: '280px', maxWidth: '820px' }}>
                    {menuData.categories.length === 0 ? (
                      <div className="px-6 py-8 text-center">
                        <p className="text-gray-500 text-sm">Programs coming soon.</p>
                      </div>
                    ) : (
                    <div className={`grid divide-x divide-white/8`}
                      style={{ gridTemplateColumns: `repeat(${Math.min(menuData.categories.length, 4)}, 1fr)` }}>
                      {menuData.categories.slice(0, 4).map((cat) => {
                        const subs = menuData.subCategories.filter(s => s.categoryId === cat.id);
                        return (
                          <div key={cat.id} className="p-5">
                            <div className="text-xs font-black uppercase tracking-widest text-gray-400 mb-4 pb-3 border-b border-white/8">
                              {cat.name}
                            </div>
                            <div className="space-y-0.5">
                              {subs.length > 0 ? subs.map((s) => {
                                const slug = (s.name || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
                                return (
                                <Link
                                  key={s.id}
                                  to={`/program/${slug}`}
                                  className="block px-3 py-2 rounded-lg hover:bg-white/5 transition-colors text-white text-xs font-medium"
                                  onClick={() => setCoursesOpen(false)}
                                >
                                  {s.name}
                                </Link>
                                );
                            }) : (
                                <p className="text-gray-600 text-xs px-3 py-2">Coming soon</p>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    )}
                    <div className="bg-[#0d0d0d] border-t border-white/8 px-5 py-3 flex items-center justify-between">
                      <p className="text-gray-500 text-xs">Not sure which track is right? Our team will help.</p>
                      <Link to="/contact" className="text-xs font-bold text-white hover:text-gray-300 transition-colors" onClick={() => setCoursesOpen(false)}>
                        Talk to a Mentor →
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* CENTER: desktop nav links */}
            <nav className="hidden md:flex items-center gap-1">
              <Link to="/alumni" className="text-gray-300 hover:text-white text-sm font-medium px-4 py-2 rounded-md hover:bg-white/5 transition-all">Alumni</Link>
              <Link to="/about" className="text-gray-300 hover:text-white text-sm font-medium px-4 py-2 rounded-md hover:bg-white/5 transition-all">About</Link>
              <Link to="/webinar" className="text-gray-300 hover:text-white text-sm font-medium px-4 py-2 rounded-md hover:bg-white/5 transition-all">Webinars</Link>
            </nav>

            {/* RIGHT: Apply Now */}
            <div>
              <Link to="/contact" className="btn-primary text-sm" onClick={closeMobile}>
                Apply Now →
              </Link>
            </div>

          </div>
        </div>
      </header>

      {/* ── MOBILE MENU ── full-screen solid overlay, sits above everything */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-[60] bg-[#0a0a0a] flex flex-col overflow-y-auto">
          {/* Mobile menu top bar */}
          <div className="flex items-center justify-between px-4 h-16 border-b border-white/8 flex-shrink-0">
            <Link to="/" onClick={closeMobile}>
              <img src="/logo.webp" alt="Instructo Edutech" className="h-11 w-auto object-contain" />
            </Link>
            <button onClick={closeMobile} className="p-2 text-gray-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Menu body */}
          <div className="flex-1 px-4 py-4">
            {/* Step 1: category list only */}
            {mobileCourseStep === null && (
              <div className="space-y-1">
                <button
                  className="w-full flex items-center justify-between px-4 py-3.5 text-left bg-white/5 rounded-xl transition-colors hover:bg-white/8"
                  onClick={() => setMobileCourseStep('categories')}
                >
                  <span className="text-white font-bold text-base">Courses</span>
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                </button>
                {[
                  { label: 'Alumni', to: '/alumni' },
                  { label: 'About', to: '/about' },
                  { label: 'Webinars', to: '/webinar' },
                  { label: 'Blog', to: '/blog' },
                  { label: 'Contact', to: '/contact' },
                ].map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={closeMobile}
                    className="flex items-center justify-between px-4 py-3.5 text-gray-200 text-base font-medium rounded-xl hover:bg-white/5 transition-colors"
                  >
                    {item.label}
                    <ChevronRight className="w-4 h-4 text-gray-600" />
                  </Link>
                ))}
              </div>
            )}

            {/* Step 2: category tiles */}
            {mobileCourseStep === 'categories' && (
              <div>
                <button
                  className="flex items-center gap-2 text-gray-400 hover:text-white text-sm mb-5 transition-colors"
                  onClick={() => setMobileCourseStep(null)}
                >
                  <ChevronDown className="w-4 h-4 rotate-90" /> Back
                </button>
                <p className="text-gray-500 text-xs uppercase tracking-widest font-semibold mb-4 px-1">Select a category</p>
                {menuData.categories.length === 0 ? (
                  <p className="text-gray-500 text-sm px-1 py-4 text-center">Programs coming soon.</p>
                ) : (
                  <div className="space-y-3">
                    {menuData.categories.map((cat) => {
                      const subCount = menuData.subCategories.filter(s => s.categoryId === cat.id).length;
                      return (
                        <button
                          key={cat.id}
                          onClick={() => setMobileCourseStep(cat.id)}
                          className="w-full flex items-center justify-between bg-[#111] border border-white/8 rounded-xl px-5 py-4 hover:border-white/20 transition-all"
                        >
                          <div className="text-left">
                            <p className="text-white font-bold text-sm">{cat.name}</p>
                            <p className="text-gray-500 text-xs">{subCount} sub-categories</p>
                          </div>
                          <ChevronRight className="w-4 h-4 text-gray-500" />
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* Step 3: sub-categories for selected category */}
            {typeof mobileCourseStep === 'number' && (
              <div>
                <button
                  className="flex items-center gap-2 text-gray-400 hover:text-white text-sm mb-5 transition-colors"
                  onClick={() => setMobileCourseStep('categories')}
                >
                  <ChevronDown className="w-4 h-4 rotate-90" /> Back to Categories
                </button>
                <p className="text-white font-black text-lg mb-5 px-1">
                  {menuData.categories.find(c => c.id === mobileCourseStep)?.name}
                </p>
                <div className="space-y-2">
                  {menuData.subCategories.filter(s => s.categoryId === mobileCourseStep).map((s) => {
                    const slug = (s.name || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
                    return (
                    <Link
                      key={s.id}
                      to={`/program/${slug}`}
                      onClick={closeMobile}
                      className="flex items-center justify-between bg-[#111] border border-white/8 rounded-xl px-5 py-4 hover:border-white/20 transition-all"
                    >
                      <p className="text-white font-semibold text-sm">{s.name}</p>
                      <ChevronRight className="w-4 h-4 text-gray-500 flex-shrink-0" />
                    </Link>
                    );
                  })}
                  {menuData.subCategories.filter(s => s.categoryId === mobileCourseStep).length === 0 && (
                    <p className="text-gray-500 text-sm px-1">No sub-categories yet.</p>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Bottom CTA */}
          <div className="px-4 pb-8 pt-4 border-t border-white/8 flex-shrink-0">
            <Link to="/contact" onClick={closeMobile} className="btn-primary w-full justify-center text-sm">
              Apply Now →
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
