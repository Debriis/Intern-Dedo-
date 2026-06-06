import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import StatsCard from '../../components/StatsCard';
import Navbar from '../../components/Navbar';

export default function AdminDashboard() {
  const [stats, setStats] = useState({});

  useEffect(() => {
    api.get('/admin/stats').then(({ data }) =>
      setStats({ users: data.totalUsers, stores: data.totalStores, ratings: data.totalRatings })
    );
  }, []);

  return (
    <div style={s.page}>
      <Navbar />

      {/* Hero */}
      <div style={s.hero}>
        <div style={s.overlay} />
        <h1 style={s.heroText}>Dashboard</h1>
        <div style={{ position: 'relative', zIndex: 1 }}>
          <p style={s.heroTitle}>Welcome back, Admin</p>
          <p style={s.heroSub}>Manage your platform from here</p>
        </div>
      </div>

      <div style={s.content}>
        {/* Stats */}
        <div style={s.statsRow}>
          <StatsCard label="Total Users" value={stats.users ?? '—'} icon="👤" />
          <StatsCard label="Total Stores" value={stats.stores ?? '—'} icon="🏪" />
          <StatsCard label="Total Ratings" value={stats.ratings ?? '—'} icon="⭐" />
        </div>

        {/* Quick Actions */}
        <h2 style={s.sectionTitle}>Quick Actions</h2>
        <div style={s.actions}>
          <Link to="/admin/users" style={{ textDecoration: 'none' }}>
            <div style={s.actionCard}>
              <span style={s.actionIcon}>👥</span>
              <p style={s.actionLabel}>Manage Users</p>
              <p style={s.actionSub}>View, add, filter users</p>
            </div>
          </Link>
          <Link to="/admin/stores" style={{ textDecoration: 'none' }}>
            <div style={s.actionCard}>
              <span style={s.actionIcon}>🏪</span>
              <p style={s.actionLabel}>Manage Stores</p>
              <p style={s.actionSub}>View stores and ratings</p>
            </div>
          </Link>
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
  heroTitle: {
    fontSize: 28, fontWeight: 800, color: '#fff',
    margin: '0 0 4px', letterSpacing: '-0.5px',
  },
  heroSub: {
    fontSize: 13, color: 'rgba(255,255,255,0.5)', margin: 0,
  },
  content: { maxWidth: '1060px', margin: '0 auto', padding: '2.5rem 2rem' },
  statsRow: {
    display: 'grid', gridTemplateColumns: 'repeat(3,1fr)',
    gap: '16px', marginBottom: '2.5rem',
  },
  sectionTitle: {
    fontSize: 15, fontWeight: 700,
    color: 'rgba(255,255,255,0.5)', marginBottom: '1rem',
    textTransform: 'uppercase', letterSpacing: '0.8px',
  },
  actions: { display: 'flex', gap: '16px', flexWrap: 'wrap' },
  actionCard: {
    background: '#161616', border: '1px solid rgba(255,255,255,0.07)',
    borderRadius: 16, padding: '1.5rem', width: 200, cursor: 'pointer',
  },
  actionIcon: { fontSize: 24 },
  actionLabel: { fontSize: 14, fontWeight: 700, color: '#fff', margin: '10px 0 4px' },
  actionSub: { fontSize: 12, color: 'rgba(255,255,255,0.35)', margin: 0 },
};