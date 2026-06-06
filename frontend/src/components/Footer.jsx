export default function Footer() {
  return (
    <footer style={s.footer}>

      {/* CTA Banner */}
      <div style={s.cta}>
        <div style={s.ctaLeft}>
          <h2 style={s.ctaTitle}>Ready to Find<br />Your Favorite Store?</h2>
          <div style={s.emailRow}>
            <input placeholder="Your Email" style={s.emailInput} />
            <button style={s.sendBtn}>Send</button>
          </div>
        </div>
        <div style={s.ctaRight}>
          <p style={s.ctaRightTitle}>StoreRater for Everyone</p>
          <p style={s.ctaRightDesc}>
            We'll help you find the best stores near you, read real ratings,
            and share your own experience with the community.
          </p>
        </div>
      </div>

      {/* Links + Social */}
      <div style={s.linksRow}>
        <div style={s.linkCol}>
          <p style={s.colTitle}>About</p>
          <p style={s.colLink}>Blog</p>
          <p style={s.colLink}>Meet The Team</p>
          <p style={s.colLink}>Contact Us</p>
        </div>
        <div style={s.linkCol}>
          <p style={s.colTitle}>Support</p>
          <p style={s.colLink}>Contact Us</p>
          <p style={s.colLink}>FAQ</p>
          <p style={s.colLink} >Privacy Policy</p>
        </div>
        <div style={{ marginLeft: 'auto', textAlign: 'right' }}>
          <p style={s.colTitle}>Social Media</p>
          <div style={s.socialRow}>
            {['𝕏', 'f', 'in', '📷'].map((icon, i) => (
              <div key={i} style={s.socialBtn}>{icon}</div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={s.bottomBar}>
        <p style={s.copyright}>© {new Date().getFullYear()} StoreRater. All rights reserved.</p>
        <div style={s.bottomLinks}>
          <span style={s.colLink}>Terms of Service</span>
          <span style={s.colLink}>Privacy Policy</span>
        </div>
      </div>

    </footer>
  );
}

const s = {
  footer: {
    background: '#0a0a0a',
    borderTop: '1px solid rgba(255,255,255,0.07)',
    padding: '0',
    fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', sans-serif",
  },
  cta: {
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    flexWrap: 'wrap', gap: 32,
    background: '#161616',
    border: '1px solid rgba(255,255,255,0.07)',
    borderRadius: 20, margin: '2.5rem 2.5rem 0',
    padding: '2.5rem 3rem',
  },
  ctaLeft: { flex: 1, minWidth: 240 },
  ctaTitle: {
    fontSize: 'clamp(22px, 3vw, 32px)', fontWeight: 800,
    color: '#fff', lineHeight: 1.2, margin: '0 0 1.5rem',
    letterSpacing: '-0.5px',
  },
  emailRow: { display: 'flex', gap: 0, alignItems: 'center' },
  emailInput: {
    padding: '10px 18px', borderRadius: '50px 0 0 50px',
    border: '1px solid rgba(255,255,255,0.15)', borderRight: 'none',
    background: 'rgba(255,255,255,0.06)', color: '#fff',
    fontSize: 13, outline: 'none', width: 200,
  },
  sendBtn: {
    padding: '10px 22px', borderRadius: '0 50px 50px 0',
    border: 'none', background: '#fff', color: '#000',
    fontSize: 13, fontWeight: 700, cursor: 'pointer',
  },
  ctaRight: { flex: 1, minWidth: 220, maxWidth: 340 },
  ctaRightTitle: { fontSize: 14, fontWeight: 700, color: '#fff', margin: '0 0 8px' },
  ctaRightDesc: { fontSize: 13, color: 'rgba(255,255,255,0.4)', lineHeight: 1.6, margin: 0 },

  linksRow: {
    display: 'flex', gap: 48, flexWrap: 'wrap',
    padding: '2.5rem 3rem',
    borderBottom: '1px solid rgba(255,255,255,0.07)',
  },
  linkCol: {},
  colTitle: { fontSize: 14, fontWeight: 700, color: '#fff', margin: '0 0 12px' },
  colLink: {
    fontSize: 13, color: 'rgba(255,255,255,0.4)',
    margin: '0 0 8px', cursor: 'pointer',
  },
  socialRow: { display: 'flex', gap: 10, marginTop: 12, justifyContent: 'flex-end' },
  socialBtn: {
    width: 38, height: 38, borderRadius: '50%',
    background: '#222', border: '1px solid rgba(255,255,255,0.1)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: 13, color: '#fff', cursor: 'pointer',
  },

  bottomBar: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    flexWrap: 'wrap', gap: 12,
    padding: '1.25rem 3rem',
  },
  copyright: { fontSize: 12, color: 'rgba(255,255,255,0.25)', margin: 0 },
  bottomLinks: { display: 'flex', gap: 20 },
};