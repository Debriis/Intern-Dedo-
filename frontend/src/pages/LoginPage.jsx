import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post('/auth/login', form);
      login(data);
      if (data.role === 'admin') navigate('/admin');
      else if (data.role === 'store_owner') navigate('/owner');
      else navigate('/stores');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={s.page}>
      <div style={s.glow} />
      <div style={s.card}>
        <div style={s.iconWrap}>
          <div style={s.icon}>✦</div>
        </div>
        <h2 style={s.title}>Sign In</h2>
        <p style={s.sub}>Please enter your details to sign in.</p>
        <form onSubmit={submit} style={s.form}>
          <input style={s.input} name="email" type="email" placeholder="Enter your email address" value={form.email} onChange={handle} required />
          <input style={s.input} name="password" type="password" placeholder="Password" value={form.password} onChange={handle} required />
          <div style={{ textAlign: 'right' }}>
            <span style={s.forgot}>Forgot Password?</span>
          </div>
          <button style={s.btn} disabled={loading}>{loading ? 'Signing in...' : 'Sign in'}</button>
        </form>
        <div style={s.orWrap}>
          <div style={s.orLine} /><span style={s.orText}>OR</span><div style={s.orLine} />
        </div>
        <p style={s.registerText}>Don't have an account? <Link to="/register" style={s.registerLink}>Sign up</Link></p>
      </div>
    </div>
  );
}

const s = {
  page: { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'radial-gradient(ellipse at 60% 10%, #1a1a2e 0%, #0a0a0a 70%)', position: 'relative', overflow: 'hidden' },
  glow: { position: 'absolute', top: '-100px', right: '-100px', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(255,255,255,0.06) 0%, transparent 70%)', pointerEvents: 'none' },
  card: { background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '24px', padding: '2.5rem 2rem', width: '100%', maxWidth: '400px', position: 'relative', zIndex: 1 },
  iconWrap: { display: 'flex', justifyContent: 'center', marginBottom: '1rem' },
  icon: { width: '48px', height: '48px', borderRadius: '50%', border: '1.5px dashed rgba(255,255,255,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', color: 'rgba(255,255,255,0.6)' },
  title: { textAlign: 'center', fontSize: '22px', fontWeight: 600, color: '#fff', marginBottom: '6px' },
  sub: { textAlign: 'center', fontSize: '13px', color: 'rgba(255,255,255,0.45)', marginBottom: '1.8rem' },
  form: { display: 'flex', flexDirection: 'column', gap: '12px' },
  input: { padding: '12px 16px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.07)', color: '#fff', fontSize: '13px', outline: 'none', width: '100%' },
  forgot: { fontSize: '12px', color: 'rgba(255,255,255,0.4)', cursor: 'pointer' },
  btn: { padding: '13px', borderRadius: '12px', background: '#fff', color: '#000', border: 'none', fontSize: '14px', fontWeight: 600, cursor: 'pointer', marginTop: '4px', fontFamily: 'Poppins, sans-serif' },
  orWrap: { display: 'flex', alignItems: 'center', gap: '10px', margin: '1.2rem 0' },
  orLine: { flex: 1, height: '1px', background: 'rgba(255,255,255,0.1)' },
  orText: { fontSize: '12px', color: 'rgba(255,255,255,0.3)' },
  registerText: { textAlign: 'center', fontSize: '13px', color: 'rgba(255,255,255,0.4)', marginTop: '0.5rem' },
  registerLink: { color: '#fff', fontWeight: 600, textDecoration: 'none' },
};