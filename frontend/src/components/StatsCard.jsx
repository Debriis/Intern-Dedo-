export default function StatsCard({ label, value, icon }) {
  return (
    <div style={{
      background: '#fff', border: '1px solid #e5e7eb', borderRadius: 12,
      padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 8,
    }}>
      <span style={{ fontSize: 13, color: '#6b7280' }}>{label}</span>
      <span style={{ fontSize: 32, fontWeight: 700, color: '#111' }}>{value}</span>
    </div>
  );
}