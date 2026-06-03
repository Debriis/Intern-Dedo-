import StarRating from './StarRating';

export default function ProductCard({ store, userRating, onRate }) {
  return (
    <div style={{
      background: '#fff', border: '1px solid #e5e7eb', borderRadius: 16,
      padding: 20, display: 'flex', flexDirection: 'column', gap: 12,
      boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <p style={{ fontWeight: 600, fontSize: 15, margin: 0 }}>{store.name}</p>
          <p style={{ fontSize: 12, color: '#6b7280', margin: '4px 0 0' }}>{store.address}</p>
        </div>
        <span style={{
          fontSize: 11, background: '#f3f4f6', padding: '2px 10px',
          borderRadius: 20, color: '#374151',
        }}>Store</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <StarRating value={store.averageRating} readonly />
        <span style={{ fontSize: 13, fontWeight: 600 }}>{store.averageRating?.toFixed(1)}</span>
      </div>
      <div>
        <p style={{ fontSize: 12, color: '#6b7280', marginBottom: 4 }}>Your rating:</p>
        <StarRating value={userRating} onChange={(v) => onRate(store.id, v)} />
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <button onClick={() => onRate(store.id, userRating)}
          style={{ flex: 1, padding: '8px 0', borderRadius: 8, border: '1px solid #d1d5db',
            background: '#fff', cursor: 'pointer', fontSize: 13 }}>
          Add to Cart
        </button>
        <button style={{ flex: 1, padding: '8px 0', borderRadius: 8, border: 'none',
          background: '#111', color: '#fff', cursor: 'pointer', fontSize: 13 }}>
          Buy Now
        </button>
      </div>
    </div>
  );
}