import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const navLinks = {
  admin: [{ to: '/admin', label: 'Dashboard' }, { to: '/admin/users', label: 'Users' }, { to: '/admin/stores', label: 'Stores' }],
  store_owner: [{ to: '/owner', label: 'Dashboard' }],
  user: [{ to: '/stores', label: 'Stores' }],
};

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const handleLogout = () => { logout(); navigate('/login'); };
  const links = navLinks[user?.role] || [];

  return (
    <nav style={s.nav}>
      <span style={s.brand}>✦ StoreRater</span>
      <div style={s.links}>
        {links.map((l) => (
          <Link key={l.to} to={l.to} style={{
            ...s.link,
            color: location.pathname === l.to ? '#fff' : 'rgba(255,255,255,0.5)',
            fontWeight: location.pathname === l.to ? 700 : 400,
          }}>{l.label}</Link>
        ))}
      </div>
      <div style={s.right}>
        <span style={s.role}>{user?.role?.replace('_', ' ')}</span>
        <button style={s.btn} onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
}

const s = {
  nav: {
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '0 2.5rem', height: '64px',
    background: '#111', borderBottom: '1px solid rgba(255,255,255,0.07)',
    position: 'sticky', top: 0, zIndex: 100,
    fontFamily: "-apple-system, 'SF Pro Display', 'Helvetica Neue', sans-serif",
  },
  brand: { fontSize: '17px', fontWeight: 800, color: '#fff', letterSpacing: '-0.3px' },
  links: { display: 'flex', gap: '28px' },
  link: { textDecoration: 'none', fontSize: '14px', transition: 'color 0.2s' },
  right: { display: 'flex', alignItems: 'center', gap: '12px' },
  role: {
    fontSize: '11px', background: 'rgba(255,255,255,0.08)',
    padding: '4px 10px', borderRadius: '20px',
    color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.5px',
  },
  btn: {
    padding: '7px 18px', borderRadius: '20px',
    background: '#fff', color: '#000',
    border: 'none', fontSize: '13px', fontWeight: 600, cursor: 'pointer',
  },
};