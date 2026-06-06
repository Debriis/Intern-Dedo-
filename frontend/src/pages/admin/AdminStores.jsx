import { useEffect, useState } from 'react';
import api from '../../api/axios';
import Navbar from '../../components/Navbar';
import toast from 'react-hot-toast';

const emptyForm = { name: '', email: '', address: '' };

export default function AdminStores() {
  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState({ name: '', address: '' });
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.get('/admin/stores', { params: search }).then(({ data }) => setStores(data));
  }, [search]);

  const fetchStores = () => {
    api.get('/admin/stores', { params: search }).then(({ data }) => setStores(data));
  };

  const validate = () => {
    const e = {};
    if (form.name.length < 3 || form.name.length > 60) e.name = 'Name must be 3–60 characters';
    if (form.address.length > 400) e.address = 'Address max 400 characters';
    if (form.email && !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await api.post('/admin/stores', form);
      toast.success('Store created!');
      setForm(emptyForm);
      setShowForm(false);
      fetchStores();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create store');
    } finally { setLoading(false); }
  };

  return (
    <div style={s.page}>
      <Navbar />

      {/* Hero */}
      <div style={s.hero}>
        <div style={s.overlay} />
        <h1 style={s.heroText}>Stores</h1>
        <div style={{ position: 'relative', zIndex: 1 }}>
          <p style={s.heroTitle}>Manage Stores</p>
          <p style={s.heroSub}>{stores.length} total stores on the platform</p>
        </div>
      </div>

      <div style={s.body}>

        {/* Sidebar */}
        <aside style={s.sidebar}>
          <p style={s.sidebarTitle}>Filters</p>

          <p style={s.filterLabel}>Store Name</p>
          <input
            placeholder="Filter by name..."
            value={search.name}
            onChange={(e) => setSearch({ ...search, name: e.target.value })}
            style={s.sidebarInput}
          />

          <div style={{ marginTop: 16 }}>
            <p style={s.filterLabel}>Address</p>
            <input
              placeholder="Filter by address..."
              value={search.address}
              onChange={(e) => setSearch({ ...search, address: e.target.value })}
              style={s.sidebarInput}
            />
          </div>

          <div style={s.sidebarDivider} />

          <button style={s.addBtn} onClick={() => setShowForm(!showForm)}>
            {showForm ? '✕ Cancel' : '+ Add Store'}
          </button>
        </aside>

        {/* Main */}
        <div style={s.main}>

          {/* Add Store Form */}
          {showForm && (
            <div style={s.formCard}>
              <h3 style={s.formTitle}>Create new store</h3>
              <form onSubmit={submit} style={s.form}>
                <div style={s.formGrid}>
                  {[
                    { name: 'name', placeholder: 'Store name', type: 'text' },
                    { name: 'email', placeholder: 'Store email (optional)', type: 'email' },
                    { name: 'address', placeholder: 'Address', type: 'text' },
                  ].map((f) => (
                    <div key={f.name}>
                      <input
                        style={s.input} name={f.name} type={f.type}
                        placeholder={f.placeholder} value={form[f.name]}
                        onChange={(e) => setForm({ ...form, [e.target.name]: e.target.value })}
                      />
                      {errors[f.name] && <p style={s.err}>{errors[f.name]}</p>}
                    </div>
                  ))}
                </div>
                <button style={s.submitBtn} disabled={loading}>
                  {loading ? 'Creating...' : 'Create Store'}
                </button>
              </form>
            </div>
          )}

          {/* Cards Grid */}
          <div style={s.grid}>
            {stores.map((store) => (
              <div key={store.id} style={s.card}>
                <div style={s.imgArea}>
                  <span style={s.badge}>Store</span>
                  <div style={{ fontSize: 52 }}>🏪</div>
                </div>
                <div style={s.info}>
                  <p style={s.storeName}>{store.name}</p>
                  <p style={s.storeEmail}>{store.email || '—'}</p>
                  <p style={s.storeAddr}>{store.address}</p>
                  <div style={s.ratingRow}>
                    <span style={{ color: '#f5a623', fontSize: 14 }}>★</span>
                    <span style={s.ratingVal}>
                      {store.averageRating ? Number(store.averageRating).toFixed(1) : 'No ratings'}
                    </span>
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
    </div>
  );
}

const s = {
  page: {
    minHeight: '100vh', background: '#0a0a0a',
    fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', sans-serif",
  },
  hero: {
    position: 'relative', height: '260px',
    backgroundImage: 'url(/hero.jpg)',
    backgroundSize: 'cover', backgroundPosition: 'center',
    display: 'flex', flexDirection: 'column',
    alignItems: 'flex-start', justifyContent: 'flex-end',
    padding: '0 2.5rem 2rem', overflow: 'hidden',
  },
  overlay: {
    position: 'absolute', inset: 0,
    background: 'linear-gradient(to bottom, rgba(0,0,0,0.2), rgba(0,0,0,0.75))',
  },
  heroText: {
    fontSize: 'clamp(80px, 14vw, 160px)', fontWeight: 800,
    color: 'rgba(255,255,255,0.07)', lineHeight: 1,
    position: 'absolute', bottom: -20, right: '2rem',
    letterSpacing: '-6px', userSelect: 'none', pointerEvents: 'none',
    whiteSpace: 'nowrap',
  },
  heroTitle: { fontSize: 28, fontWeight: 800, color: '#fff', margin: '0 0 4px', letterSpacing: '-0.5px' },
  heroSub: { fontSize: 13, color: 'rgba(255,255,255,0.5)', margin: 0 },

  body: { display: 'flex' },

  sidebar: {
    width: 220, flexShrink: 0,
    padding: '2rem 1.5rem',
    borderRight: '1px solid rgba(255,255,255,0.06)',
    minHeight: 'calc(100vh - 260px)',
  },
  sidebarTitle: { fontSize: 15, fontWeight: 700, color: '#fff', marginBottom: 16 },
  filterLabel: {
    fontSize: 11, fontWeight: 700, letterSpacing: '0.8px',
    color: 'rgba(255,255,255,0.35)', textTransform: 'uppercase', marginBottom: 8,
  },
  sidebarInput: {
    width: '100%', padding: '9px 12px', borderRadius: 10,
    border: '1px solid rgba(255,255,255,0.1)',
    background: 'rgba(255,255,255,0.05)', color: '#fff',
    fontSize: 13, outline: 'none', boxSizing: 'border-box',
  },
  sidebarDivider: { height: 1, background: 'rgba(255,255,255,0.07)', margin: '20px 0' },
  addBtn: {
    width: '100%', padding: '10px 0', borderRadius: 10,
    background: '#fff', color: '#000', border: 'none',
    fontSize: 13, fontWeight: 700, cursor: 'pointer',
  },

  main: { flex: 1, padding: '2rem' },

  formCard: {
    background: '#161616', border: '1px solid rgba(255,255,255,0.08)',
    borderRadius: 16, padding: '1.5rem', marginBottom: '1.5rem',
  },
  formTitle: { fontSize: 15, fontWeight: 700, color: '#fff', marginBottom: '1rem' },
  form: { display: 'flex', flexDirection: 'column', gap: 12 },
  formGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 },
  input: {
    width: '100%', padding: '10px 14px', borderRadius: 10,
    border: '1px solid rgba(255,255,255,0.1)',
    background: 'rgba(255,255,255,0.06)', color: '#fff',
    fontSize: 13, outline: 'none', boxSizing: 'border-box',
  },
  submitBtn: {
    padding: '10px 24px', borderRadius: 10,
    background: '#fff', color: '#000', border: 'none',
    fontSize: 13, fontWeight: 700, cursor: 'pointer', alignSelf: 'flex-start',
  },
  err: { color: '#f87171', fontSize: 11, marginTop: 3 },

  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
    gap: 16,
  },
  card: {
    background: '#161616', border: '1px solid rgba(255,255,255,0.07)',
    borderRadius: 16, overflow: 'hidden',
  },
  imgArea: {
    background: '#1e1e1e', height: 160, position: 'relative',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  },
  badge: {
    position: 'absolute', top: 10, right: 10,
    background: '#2a2a2a', border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: 20, fontSize: 11, padding: '3px 10px',
    color: 'rgba(255,255,255,0.6)',
  },
  info: { padding: '14px 16px 16px' },
  storeName: { fontSize: 15, fontWeight: 700, color: '#fff', margin: '0 0 4px', letterSpacing: '-0.2px' },
  storeEmail: { fontSize: 12, color: 'rgba(255,255,255,0.3)', margin: '0 0 4px' },
  storeAddr: { fontSize: 12, color: 'rgba(255,255,255,0.3)', margin: '0 0 10px', lineHeight: 1.4 },
  ratingRow: { display: 'flex', alignItems: 'center', gap: 5 },
  ratingVal: { fontSize: 13, fontWeight: 700, color: '#fff' },
};