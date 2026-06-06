import { useState } from 'react';

export default function ProductCard({ store, userRating, onRate }) {
  const [hovered, setHovered] = useState(0);

  return (
    <div style={{
      width: 220,
      background: '#000',
      borderRadius: 22,
      overflow: 'hidden',
      boxShadow: '0 4px 32px rgba(0,0,0,0.6)',
      fontFamily: "'DM Sans', sans-serif",
    }}>

      {/* Light rounded image block */}
      <div style={{
        margin: '12px 12px 0',
        height: 190,
        background: '#e8e8e4',
        borderRadius: 14,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Replace with <img> if you have a real image */}
        <span style={{ fontSize: 80 }}>🏪</span>

        <span style={{
          position: 'absolute',
          top: 10,
          right: 10,
          fontSize: 11,
          fontWeight: 500,
          color: '#333',
          background: 'rgba(255,255,255,0.75)',
          backdropFilter: 'blur(6px)',
          borderRadius: 20,
          padding: '3px 11px',
        }}>
          Store
        </span>
      </div>

      {/* Black details area */}
      <div style={{ padding: '13px 14px 15px', background: '#000' }}>

        <p style={{ fontWeight: 600, fontSize: 14, color: '#fff', margin: '0 0 4px' }}>
          {store.name}
        </p>

        <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 13 }}>
          <span style={{ color: '#f59e0b', fontSize: 13 }}>★</span>
          <span style={{ fontSize: 12, color: '#666' }}>
            {store.averageRating?.toFixed(1) ?? 'Not rated'} · {store.address}
          </span>
        </div>

        {/* Interactive star rating */}
        <div style={{ display: 'flex', gap: 3, marginBottom: 14 }}>
          {[1, 2, 3, 4, 5].map((v) => (
            <span
              key={v}
              onMouseEnter={() => setHovered(v)}
              onMouseLeave={() => setHovered(0)}
              onClick={() => onRate(store.id, v)}
              style={{
                fontSize: 18,
                lineHeight: 1,
                cursor: 'pointer',
                color: v <= (hovered || userRating) ? '#f59e0b' : '#333',
                transition: 'color 0.1s, transform 0.1s',
                transform: hovered === v ? 'scale(1.2)' : 'scale(1)',
              }}
            >
              ★
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div style={{ display: 'flex', gap: 7 }}>
          <button
            onClick={() => onRate(store.id, userRating)}
            style={{
              flex: 1,
              padding: '9px 0',
              borderRadius: 12,
              border: '1px solid #2a2a2a',
              background: 'transparent',
              fontSize: 12,
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 500,
              color: '#aaa',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 5,
            }}
          >
            ↗ Details
          </button>

          <button
            style={{
              flex: 1.2,
              padding: '9px 0',
              borderRadius: 12,
              border: 'none',
              background: '#fff',
              fontSize: 12,
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 700,
              color: '#111',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 5,
              boxShadow: '0 2px 10px rgba(255,255,255,0.08)',
            }}
          >
            ★ Rate Store
          </button>
        </div>
      </div>
    </div>
  );
}