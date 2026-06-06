import StarRating from './StarRating';

export default function StoreDetailsModal({ store, onClose, onRate }) {
  if (!store) return null;

  return (
    <>
      {/* Backdrop */}
      <div onClick={onClose} style={s.backdrop} />

      {/* Modal */}
      <div style={s.modal}>

        {/* Close btn */}
        <button onClick={onClose} style={s.closeBtn}>✕</button>

        <div style={s.inner}>
          {/* Left — image */}
          <div style={s.imgCol}>
            <div style={s.mainImg}>
              <span style={{ fontSize: 80 }}>🏪</span>
            </div>
          </div>

          {/* Right — details */}
          <div style={s.detailCol}>
            <p style={s.backLink} onClick={onClose}>← Back to All Stores</p>

            <h2 style={s.name}>{store.name}</h2>
            <p style={s.meta}>
              <span style={s.inStock}>● Open</span>
              &nbsp;·&nbsp;
              <span style={s.sku}>{store.address}</span>
            </p>

            {/* Stars */}
            <div style={s.starsRow}>
              {[1,2,3,4,5].map(i => (
                <span key={i} style={{ color: i <= Math.round(store.averageRating || 0) ? '#f5a623' : '#333', fontSize: 20 }}>★</span>
              ))}
              <span style={s.ratingNum}>
                {store.averageRating ?? 'No ratings yet'}
              </span>
            </div>

            <p style={s.desc}>
              This store is registered on StoreRater. Browse user ratings and submit your own experience to help others discover great stores near them.
            </p>

            {/* Special features */}
            <div style={s.features}>
              <p style={s.featTitle}>Store Details:</p>
              {[
                `Address: ${store.address}`,
                `Average Rating: ${store.averageRating ?? 'Not rated yet'}`,
                `Your Rating: ${store.userRating ? `${store.userRating} / 5` : 'Not rated'}`,
              ].map((f, i) => (
                <div key={i} style={s.featRow}>
                  <span style={s.check}>✓</span>
                  <span style={s.featText}>{f}</span>
                </div>
              ))}
            </div>

            <div style={s.divider} />

            {/* Submit rating */}
            <div style={s.rateSection}>
              <p style={s.rateLabel}>
                {store.userRating ? 'Update your rating' : 'Submit your rating'}
              </p>
              <StarRating
                value={store.userRating || 0}
                onChange={(val) => { onRate(store.id, val); onClose(); }}
              />
            </div>

            <div style={s.divider} />

            {/* Category tags */}
            <p style={s.tags}>
              <span style={s.tagLabel}>Category: </span>Store
              &nbsp;·&nbsp;
              <span style={s.tagLabel}>Tags: </span>
              {store.name?.split(' ').join(', ')}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

const s = {
  backdrop: {
    position: 'fixed', inset: 0,
    background: 'rgba(0,0,0,0.75)',
    backdropFilter: 'blur(6px)',
    zIndex: 200,
  },
  modal: {
    position: 'fixed',
    top: '50%', left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '90%', maxWidth: 860,
    maxHeight: '90vh', overflowY: 'auto',
    background: '#111',
    border: '1px solid rgba(255,255,255,0.08)',
    borderRadius: 20,
    zIndex: 201,
    padding: '2rem',
  },
  closeBtn: {
    position: 'absolute', top: 16, right: 16,
    background: 'rgba(255,255,255,0.08)',
    border: 'none', color: '#fff',
    width: 32, height: 32, borderRadius: '50%',
    fontSize: 14, cursor: 'pointer',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  },
  inner: { display: 'flex', gap: '2rem', flexWrap: 'wrap' },

  // Left
  imgCol: { flex: '0 0 300px' },
  mainImg: {
    background: '#1e1e1e', borderRadius: 14,
    height: 300, display: 'flex',
    alignItems: 'center', justifyContent: 'center',
    marginBottom: 12,
  },

  // Right
  detailCol: { flex: 1, minWidth: 260 },
  backLink: {
    fontSize: 13, color: 'rgba(255,255,255,0.4)',
    marginBottom: 16, cursor: 'pointer',
  },
  name: {
    fontSize: 26, fontWeight: 800, color: '#fff',
    margin: '0 0 8px', letterSpacing: '-0.5px',
  },
  meta: { fontSize: 13, color: 'rgba(255,255,255,0.4)', marginBottom: 12 },
  inStock: { color: '#4ade80', fontWeight: 600 },
  sku: { color: 'rgba(255,255,255,0.3)' },

  starsRow: { display: 'flex', alignItems: 'center', gap: 4, marginBottom: 16 },
  ratingNum: { fontSize: 13, color: 'rgba(255,255,255,0.4)', marginLeft: 6 },

  desc: {
    fontSize: 13, color: 'rgba(255,255,255,0.5)',
    lineHeight: 1.7, marginBottom: 20,
  },

  features: { marginBottom: 20 },
  featTitle: { fontSize: 14, fontWeight: 700, color: '#fff', marginBottom: 10 },
  featRow: { display: 'flex', alignItems: 'flex-start', gap: 8, marginBottom: 6 },
  check: { color: '#4ade80', fontSize: 13, marginTop: 1 },
  featText: { fontSize: 13, color: 'rgba(255,255,255,0.55)' },

  divider: { height: 1, background: 'rgba(255,255,255,0.07)', margin: '16px 0' },

  rateSection: { marginBottom: 4 },
  rateLabel: {
    fontSize: 11, fontWeight: 700, letterSpacing: '0.8px',
    textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)',
    marginBottom: 8,
  },

  tags: { fontSize: 12, color: 'rgba(255,255,255,0.3)' },
  tagLabel: { color: 'rgba(255,255,255,0.5)', fontWeight: 600 },
};