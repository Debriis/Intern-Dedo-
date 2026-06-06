import { useEffect, useState } from 'react';
import api from '../../api/axios';
// import { useAuth } from '../../context/AuthContext';
import StatsCard from '../../components/StatsCard';
import SortableTable from '../../components/SortableTable';
import PasswordUpdateForm from '../../components/PasswordUpdateForm';
import Navbar from '../../components/Navbar';

export default function OwnerDashboard() {
  // const { } = useAuth();
  const [ratings, setRatings] = useState([]);
  const [avgRating, setAvgRating] = useState('—');

  useEffect(() => {
   api.get('/ratings/owner').then(({ data }) => {
      setRatings(data);
      if (data.length > 0) {
        const avg = data.reduce((a, b) => a + b.value, 0) / data.length;
        setAvgRating(avg.toFixed(1));
      }
    }).catch(() => {});
  }, []);

  const columns = [
    { key: 'user', label: 'Name', render: (_, row) => row.user?.name ?? '—' },
    { key: 'email', label: 'Email', render: (_, row) => row.user?.email ?? '—' },
    { key: 'value', label: 'Rating', render: (v) => (
      <span style={{ color: '#fbbf24', fontWeight: 600 }}>⭐ {v}</span>
    )},
    { key: 'createdAt', label: 'Date', render: (v) => v ? new Date(v).toLocaleDateString() : '—' },
  ];

  return (
    <div style={s.page}>
      <Navbar />
      <div style={s.content}>
        <h1 style={s.title}>Store Dashboard</h1>
        <p style={s.sub}>Manage your store performance</p>

        <div style={s.statsRow}>
          <StatsCard label="Total Ratings" value={ratings.length} icon="⭐" />
          <StatsCard label="Average Rating" value={avgRating} icon="📊" />
        </div>

        <h2 style={s.sectionTitle}>Ratings received</h2>
        <SortableTable columns={columns} data={ratings} />

        <div style={{ marginTop: '2rem' }}>
          <PasswordUpdateForm />
        </div>
      </div>
    </div>
  );
}

const s = {
  page: { minHeight: '100vh', background: '#0a0a0a' },
  content: { maxWidth: '960px', margin: '0 auto', padding: '2.5rem 2rem' },
  title: { fontSize: '26px', fontWeight: 700, color: '#fff', marginBottom: '4px' },
  sub: { fontSize: '13px', color: 'rgba(255,255,255,0.4)', marginBottom: '2rem' },
  statsRow: { display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: '16px', marginBottom: '2rem' },
  sectionTitle: { fontSize: '16px', fontWeight: 600, color: 'rgba(255,255,255,0.7)', marginBottom: '1rem' },
};