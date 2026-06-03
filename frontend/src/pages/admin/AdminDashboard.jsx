import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import StatsCard from '../../components/StatsCard';
import { useAuth } from '../../context/AuthContext';

export default function AdminDashboard() {
  const [stats, setStats] = useState({});
  const { logout } = useAuth();

  useEffect(() => {
    Promise.all([
      api.get('/users/stats'),
      api.get('/stores/stats'),
      api.get('/ratings/stats'),
    ]).then(([u, s, r]) =>
      setStats({ users: u.data.totalUsers, stores: s.data.totalStores, ratings: r.data.totalRatings })
    );
  }, []);

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: 40 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 32 }}>
        <h1 style={{ fontSize: 28, fontWeight: 700 }}>Admin Dashboard</h1>
        <button onClick={logout} style={{ padding: '8px 20px', borderRadius: 8,
          border: '1px solid #d1d5db', cursor: 'pointer', background: '#fff' }}>
          Logout
        </button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16, marginBottom: 32 }}>
        <StatsCard label="Total Users" value={stats.users ?? '—'} />
        <StatsCard label="Total Stores" value={stats.stores ?? '—'} />
        <StatsCard label="Total Ratings" value={stats.ratings ?? '—'} />
      </div>
      <div style={{ display: 'flex', gap: 12 }}>
        <Link to="/admin/users">
          <button style={{ padding: '10px 24px', background: '#111', color: '#fff',
            borderRadius: 8, border: 'none', cursor: 'pointer' }}>Manage Users</button>
        </Link>
        <Link to="/admin/stores">
          <button style={{ padding: '10px 24px', background: '#fff', color: '#111',
            borderRadius: 8, border: '1px solid #d1d5db', cursor: 'pointer' }}>Manage Stores</button>
        </Link>
      </div>
    </div>
  );
}