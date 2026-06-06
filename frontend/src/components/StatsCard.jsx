export default function StatsCard({ label, value, icon }) {
  return (
    <div style={s.card}>
      <p style={s.label}>{icon} {label}</p>
      <p style={s.value}>{value ?? '—'}</p>
    </div>
  );
}

const s = {
  card: { background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px', padding: '1.5rem 2rem', flex: 1, minWidth: '160px' },
  label: { fontSize: '13px', color: 'rgba(255,255,255,0.45)', marginBottom: '10px' },
  value: { fontSize: '36px', fontWeight: 700, color: '#fff' },
};