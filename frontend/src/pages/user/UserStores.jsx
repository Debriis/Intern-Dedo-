import { useEffect, useState } from 'react';
import api from '../../api/axios';
import StarRating from '../../components/StarRating';
import Navbar from '../../components/Navbar';
import toast from 'react-hot-toast';
import StoreDetailsModal from '../../components/StoreDetailsModal';
import Footer from '../../components/Footer';

const CATEGORIES = ['All', 'Food', 'Fashion', 'Electronics', 'Health', 'Other'];

export default function UserStores() {
  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState({ name: '', address: '' });
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedStore, setSelectedStore] = useState(null); // ← modal state

  useEffect(() => {
    api.get('/stores', { params: search }).then(({ data }) => setStores(data));
  }, [search]);

  const handleRate = async (storeId, value) => {
    try {
      await api.post('/ratings', { storeId, value });
      toast.success('Rating submitted!');
      api.get('/stores', { params: search }).then(({ data }) => setStores(data));
    } catch {
      toast.error('Failed to submit rating');
    }
  };

  return (
    <div style={s.page}>
      <Navbar />

      {/* Hero */}
      <div style={s.hero}>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.7))' }} />
        <h1 style={s.heroText}>Stores</h1>
        <div style={s.searchBar}>
          <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: 16 }}>🔍</span>
          <input
            placeholder="Search stores..."
            value={search.name}
            onChange={(e) => setSearch({ ...search, name: e.target.value })}
            style={s.heroInput}
          />
          <button style={s.searchBtn}>Search</button>
        </div>
      </div>

      {/* Body */}
      <div style={s.body}>

        {/* Sidebar */}
        <aside style={s.sidebar}>
          <p style={s.sidebarTitle}>Category</p>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{
                ...s.catBtn,
                background: activeCategory === cat ? '#fff' : 'transparent',
                color: activeCategory === cat ? '#000' : 'rgba(255,255,255,0.5)',
                fontWeight: activeCategory === cat ? 700 : 400,
              }}
            >
              🏪 {cat}
              {cat === 'All' && <span style={s.countBadge}>{stores.length}</span>}
            </button>
          ))}

          <div style={s.sidebarDivider} />

          <div style={s.filterGroup}>
            <p style={s.filterLabel}>Address filter</p>
            <input
              placeholder="Filter by address..."
              value={search.address}
              onChange={(e) => setSearch({ ...search, address: e.target.value })}
              style={s.sidebarInput}
            />
          </div>
        </aside>

        {/* Grid */}
        <div style={s.gridWrap}>
          <div style={s.grid}>
            {stores.map((store) => (
              <div key={store.id} style={s.card}>

                {/* Image area */}
                <div style={s.imgArea}>
                  <span style={s.badge}>Store</span>
                  <div style={s.storeIconWrap}>🏪</div>
                </div>

                {/* Info */}
                <div style={s.info}>
                  <p style={s.storeName}>{store.name}</p>

                  <div style={s.metaRow}>
                    <div style={s.ratingLeft}>
                      <span style={{ color: '#f5a623', fontSize: 13 }}>★</span>
                      <span style={s.ratingText}>{store.averageRating ?? '—'}</span>
                      <span style={s.ratingText}>· {store.userRating ? `You: ${store.userRating}` : 'Not rated'}</span>
                    </div>
                  </div>

                  <p style={s.storeAddr}>{store.address}</p>

                  <div style={{ marginBottom: 14 }}>
                    <p style={s.submitLabel}>{store.userRating ? 'Update rating' : 'Submit rating'}</p>
                    <StarRating
                      value={store.userRating || 0}
                      onChange={(val) => handleRate(store.id, val)}
                    />
                  </div>

                  <div style={s.btnRow}>
                    {/* ← THIS is the fixed button */}
                    <button style={s.btnOutline} onClick={() => setSelectedStore(store)}>
                      View Details
                    </button>
                    <button style={s.btnSolid} onClick={() => handleRate(store.id, store.userRating || 5)}>
                      Rate Store
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>

          {stores.length === 0 && (
            <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: 14, marginTop: 40 }}>
              No stores found.
            </p>
          )}
        </div>

      </div>

      <Footer />

      {/* Modal — renders on top of everything */}
      <StoreDetailsModal
        store={selectedStore}
        onClose={() => setSelectedStore(null)}
        onRate={handleRate}
      />

    </div>
  );
}

const s = {
  page: {
    minHeight: '100vh', background: '#0a0a0a',
    fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', sans-serif",
  },
  hero: {
    position: 'relative', height: '300px',
    backgroundImage: 'url(/hero.jpg)',
    backgroundSize: 'cover', backgroundPosition: 'center',
    display: 'flex', flexDirection: 'column',
    alignItems: 'center', justifyContent: 'center',
    padding: '0 2.5rem', overflow: 'hidden',
  },
  heroText: {
    fontSize: 'clamp(80px, 14vw, 160px)', fontWeight: 800,
    color: 'rgba(255,255,255,0.12)', lineHeight: 1,
    position: 'absolute', bottom: -20, left: '50%',
    transform: 'translateX(-50%)',
    letterSpacing: '-6px', userSelect: 'none', pointerEvents: 'none',
    whiteSpace: 'nowrap',
  },
  searchBar: {
    display: 'flex', alignItems: 'center', gap: 10,
    background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(12px)',
    border: '1px solid rgba(255,255,255,0.15)',
    borderRadius: 14, padding: '12px 18px',
    width: '100%', maxWidth: 540,
    position: 'relative', zIndex: 1,
  },
  heroInput: {
    flex: 1, background: 'transparent', border: 'none', outline: 'none',
    color: '#fff', fontSize: 14,
  },
  searchBtn: {
    padding: '7px 18px', borderRadius: 10, border: 'none',
    background: '#fff', color: '#000', fontSize: 13, fontWeight: 600, cursor: 'pointer',
  },
  body: { display: 'flex', gap: 0, maxWidth: '100%' },
  sidebar: {
    width: '220px', flexShrink: 0,
    padding: '2rem 1.5rem',
    borderRight: '1px solid rgba(255,255,255,0.06)',
    minHeight: 'calc(100vh - 324px)',
  },
  sidebarTitle: { fontSize: 15, fontWeight: 700, color: '#fff', marginBottom: 16 },
  catBtn: {
    display: 'flex', alignItems: 'center', gap: 8,
    width: '100%', padding: '9px 12px', borderRadius: 10,
    border: 'none', fontSize: 13, cursor: 'pointer',
    marginBottom: 4, textAlign: 'left', transition: 'all 0.15s',
  },
  countBadge: {
    marginLeft: 'auto', background: '#e74c3c',
    color: '#fff', fontSize: 10, fontWeight: 700,
    padding: '1px 6px', borderRadius: 10,
  },
  sidebarDivider: { height: 1, background: 'rgba(255,255,255,0.07)', margin: '16px 0' },
  filterGroup: {},
  filterLabel: {
    fontSize: 11, fontWeight: 700, letterSpacing: '0.8px',
    color: 'rgba(255,255,255,0.35)', textTransform: 'uppercase', marginBottom: 8,
  },
  sidebarInput: {
    width: '100%', padding: '9px 12px', borderRadius: 10,
    border: '1px solid rgba(255,255,255,0.1)',
    background: 'rgba(255,255,255,0.05)', color: '#fff',
    fontSize: 13, outline: 'none',
  },
  gridWrap: { flex: 1, padding: '2rem 2rem' },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
    gap: '16px',
  },
  card: {
    background: '#161616', border: '1px solid rgba(255,255,255,0.07)',
    borderRadius: 16, overflow: 'hidden',
  },
  imgArea: {
    background: '#1e1e1e', height: 180, position: 'relative',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  },
  badge: {
    position: 'absolute', top: 10, right: 10,
    background: '#2a2a2a', border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: 20, fontSize: 11, padding: '3px 10px',
    color: 'rgba(255,255,255,0.6)',
  },
  storeIconWrap: { fontSize: 52 },
  info: { padding: '14px 16px 16px' },
  storeName: {
    fontSize: 15, fontWeight: 700, color: '#fff',
    margin: '0 0 6px', letterSpacing: '-0.2px',
  },
  metaRow: { display: 'flex', alignItems: 'center', marginBottom: 6 },
  ratingLeft: { display: 'flex', alignItems: 'center', gap: 4 },
  ratingText: { fontSize: 12, color: 'rgba(255,255,255,0.4)' },
  storeAddr: {
    fontSize: 12, color: 'rgba(255,255,255,0.3)',
    margin: '0 0 12px', lineHeight: 1.4,
  },
  submitLabel: {
    fontSize: 10, fontWeight: 700, letterSpacing: '0.8px',
    color: 'rgba(255,255,255,0.3)', margin: '0 0 6px', textTransform: 'uppercase',
  },
  btnRow: { display: 'flex', gap: 8 },
  btnOutline: {
    flex: 1, padding: '9px 0', borderRadius: 50,
    border: '1px solid rgba(255,255,255,0.15)',
    background: 'transparent', color: '#fff',
    fontSize: 13, fontWeight: 500, cursor: 'pointer',
  },
  btnSolid: {
    flex: 1, padding: '9px 0', borderRadius: 50,
    border: 'none', background: '#fff', color: '#000',
    fontSize: 13, fontWeight: 600, cursor: 'pointer',
  },
};