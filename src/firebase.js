// ── Instructo data layer ───────────────────────────────────────────────
// Works in two modes:
//   1. localStorage-only (default — no Firebase config needed)
//   2. Firebase Firestore (opt-in via .env.local)
//
// localStorage IS the source of truth. Firebase is an optional mirror.
// Nothing is ever cleared unless the Admin explicitly deletes it.

export const CATS_COL = 'categories';
export const SUBS_COL = 'subcategories';


const LS_KEY = (col) => `instructo_${col}`;

// Detect whether real Firebase credentials are present
const FB_CONFIGURED =
  !!import.meta.env.VITE_FIREBASE_API_KEY &&
  import.meta.env.VITE_FIREBASE_API_KEY !== 'YOUR_API_KEY' &&
  !!import.meta.env.VITE_FIREBASE_PROJECT_ID &&
  import.meta.env.VITE_FIREBASE_PROJECT_ID !== 'YOUR_PROJECT_ID';

// ── localStorage helpers ───────────────────────────────────────────────
function lsRead(col) {
  try { return JSON.parse(localStorage.getItem(LS_KEY(col)) || '[]'); }
  catch { return []; }
}

function lsWrite(col, items) {
  try {
    localStorage.setItem(LS_KEY(col), JSON.stringify(items));
    // Notify same-tab listeners (Header, Programs)
    window.dispatchEvent(new CustomEvent('instructo:data', { detail: { key: LS_KEY(col) } }));
  } catch {}
}

// ── Default seed data ──────────────────────────────────────────────────
const defaultCategories = [
  { id: 1, name: 'Full Stack', active: true },
  { id: 2, name: 'Data Science', active: true },
  { id: 3, name: 'AI/ML', active: true },
  { id: 4, name: 'Cloud & DevOps', active: true },
  { id: 5, name: 'Security', active: true },
];

const defaultSubCategories = [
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

/**
 * Seed default data into localStorage if not already present.
 * Call once at app startup so Header & Programs always have data to show
 * even before the Admin panel has ever been visited.
 */
export function bootstrapData() {
  try {
    if (!lsRead(CATS_COL).length) lsWrite(CATS_COL, defaultCategories);
    if (!lsRead(SUBS_COL).length) lsWrite(SUBS_COL, defaultSubCategories);
    // Seed testimonials without dispatching event (avoids triggering re-renders at startup)
    if (!JSON.parse(localStorage.getItem('instructo_testimonials') || '[]').length) {
      localStorage.setItem('instructo_testimonials', JSON.stringify([
        { id: 1, name: 'Rahul Sharma', role: 'Software Engineer @ Google', avatar: 'https://i.pravatar.cc/80?img=11', rating: 5, text: "Instructo completely changed my trajectory. Within 6 months of their Full Stack program, I landed at Google with a 24 LPA package.", quote: "Instructo completely changed my trajectory. Within 6 months of their Full Stack program, I landed at Google with a 24 LPA package.", course: 'Full Stack Development', package: '24 LPA', active: true },
        { id: 2, name: 'Priya Nair', role: 'Data Scientist @ Microsoft', avatar: 'https://i.pravatar.cc/80?img=5', rating: 5, text: "The Data Science bootcamp was incredibly hands-on. Real datasets, real projects, and a mentor who had actually worked at a top MNC.", quote: "The Data Science bootcamp was incredibly hands-on. Real datasets, real projects, and a mentor who had actually worked at a top MNC.", course: 'Data Science & AI', package: '22 LPA', active: true },
        { id: 3, name: 'Arjun Mehta', role: 'DevOps Engineer @ Amazon', avatar: 'https://i.pravatar.cc/80?img=17', rating: 5, text: "The Cloud & DevOps track is absolutely world-class. I went from zero AWS knowledge to AWS certified and landing a role at Amazon in 5 months.", quote: "The Cloud & DevOps track is absolutely world-class. I went from zero AWS knowledge to AWS certified and landing a role at Amazon in 5 months.", course: 'Cloud & DevOps', package: '20 LPA', active: true },
        { id: 4, name: 'Sneha Reddy', role: 'Frontend Engineer @ Razorpay', avatar: 'https://i.pravatar.cc/80?img=9', rating: 5, text: "I had tried two other platforms before Instructo. Nothing compared. The live doubt sessions and resume help were above and beyond.", quote: "I had tried two other platforms before Instructo. Nothing compared. The live doubt sessions and resume help were above and beyond.", course: 'Frontend Engineering', package: '18 LPA', active: true },
        { id: 5, name: 'Karthik Iyer', role: 'ML Engineer @ Flipkart', avatar: 'https://i.pravatar.cc/80?img=22', rating: 5, text: "The GenAI module was incredible. Instructo's curriculum is literally from the future. My mentor's guidance on system design was the key differentiator.", quote: "The GenAI module was incredible. Instructo's curriculum is literally from the future. My mentor's guidance on system design was the key differentiator.", course: 'Machine Learning', package: '25 LPA', active: true },
        { id: 6, name: 'Anjali Gupta', role: 'Security Analyst @ Wipro Digital', avatar: 'https://i.pravatar.cc/80?img=25', rating: 5, text: "Cybersecurity is a niche field and Instructo's program had the depth I needed. Real pen testing labs, real results.", quote: "Cybersecurity is a niche field and Instructo's program had the depth I needed. Real pen testing labs, real results.", course: 'Cybersecurity', package: '16 LPA', active: true },
      ]));
    }
  } catch {}
}

// ── Public API ─────────────────────────────────────────────────────────

/** Synchronous read from localStorage cache — for initial render. */
export function loadCachedCollection(col) {
  return lsRead(col);
}

/**
 * Persist an array. localStorage is always written first (synchronous).
 * Firebase write is attempted in the background only if configured.
 */
export async function syncCollection(col, items) {
  // Always persist to localStorage immediately — never skip this
  lsWrite(col, items);

  if (!FB_CONFIGURED) return; // no Firebase → done

  // Optional background Firebase push
  try {
    const [{ initializeApp, getApps }, { getFirestore, collection: fbCol, doc, setDoc, getDocs, deleteDoc }] =
      await Promise.all([import('firebase/app'), import('firebase/firestore')]);
    const cfg = {
      apiKey:            import.meta.env.VITE_FIREBASE_API_KEY,
      authDomain:        import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
      projectId:         import.meta.env.VITE_FIREBASE_PROJECT_ID,
      storageBucket:     import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
      messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
      appId:             import.meta.env.VITE_FIREBASE_APP_ID,
    };
    const app = getApps().length ? getApps()[0] : initializeApp(cfg);
    const db = getFirestore(app);
    const snap = await getDocs(fbCol(db, col));
    const keepIds = new Set(items.map(i => String(i.id)));
    await Promise.all(snap.docs.filter(d => !keepIds.has(d.id)).map(d => deleteDoc(d.ref)));
    await Promise.all(items.map(item => setDoc(doc(db, col, String(item.id)), item)));
  } catch (e) {
    console.warn('[Instructo] Firebase write skipped (localStorage already saved):', e.message);
  }
}

/**
 * Subscribe to live updates.
 * - Without Firebase: listens to CustomEvent + storage event from Admin saves.
 * - With Firebase: uses onSnapshot + localStorage mirror.
 * Always fires immediately with current localStorage data.
 * Returns unsubscribe function.
 */
export function subscribeCollection(col, callback) {
  // Fire immediately so UI doesn't wait
  callback(lsRead(col));

  if (!FB_CONFIGURED) {
    // Listen for saves from the Admin panel (same tab via CustomEvent, other tabs via storage)
    const refresh = () => callback(lsRead(col));
    const onStorage = (e) => { if (!e.key || e.key === LS_KEY(col)) refresh(); };
    window.addEventListener('instructo:data', refresh);
    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener('instructo:data', refresh);
      window.removeEventListener('storage', onStorage);
    };
  }

  // Firebase mode
  let unsubFB = () => {};
  (async () => {
    try {
      const [{ initializeApp, getApps }, { getFirestore, collection: fbCol, onSnapshot }] =
        await Promise.all([import('firebase/app'), import('firebase/firestore')]);
      const cfg = {
        apiKey:            import.meta.env.VITE_FIREBASE_API_KEY,
        authDomain:        import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
        projectId:         import.meta.env.VITE_FIREBASE_PROJECT_ID,
        storageBucket:     import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
        messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
        appId:             import.meta.env.VITE_FIREBASE_APP_ID,
      };
      const app = getApps().length ? getApps()[0] : initializeApp(cfg);
      const db = getFirestore(app);
      unsubFB = onSnapshot(
        fbCol(db, col),
        (snap) => {
          const items = snap.docs
            .map(d => d.data())
            .sort((a, b) => (Number(a.id) || 0) - (Number(b.id) || 0));
          lsWrite(col, items);
          callback(items);
        },
        (err) => {
          // On error, do NOT wipe state — just use what's already in localStorage
          console.warn('[Instructo] Firestore snapshot error, keeping localStorage data:', err.message);
          callback(lsRead(col));
        }
      );
    } catch (e) {
      console.warn('[Instructo] Firebase init failed, using localStorage:', e.message);
      callback(lsRead(col));
    }
  })();

  const refreshFromLS = () => callback(lsRead(col));
  window.addEventListener('instructo:data', refreshFromLS);
  return () => {
    unsubFB();
    window.removeEventListener('instructo:data', refreshFromLS);
  };
}
