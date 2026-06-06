import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../api/axios';

export default function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', address: '', password: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    const e = {};
    if (form.name.length < 3 || form.name.length > 60) e.name = 'Name must be 20–60 characters';
    if (form.address.length > 400) e.address = 'Address max 400 characters';
    if (!/^(?=.*[A-Z])(?=.*[!@#$%^&*()\-={}|,.<>?]).{8,16}$/.test(form.password))
      e.password = 'Password: 8-16 chars, 1 uppercase, 1 special character';
    if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await api.post('/auth/register', form);
      toast.success('Registered! Please log in.');
      navigate('/login');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    { name: 'name', placeholder: 'Full name (min 20 characters)', type: 'text' },
    { name: 'email', placeholder: 'Email address', type: 'email' },
    { name: 'address', placeholder: 'Address', type: 'text' },
    { name: 'password', placeholder: 'Password', type: 'password' },
  ];

  return (
    <div style={s.page}>
      <div style={s.glow} />
      <div style={s.card}>
        <div style={s.iconWrap}><div style={s.icon}>✦</div></div>
        <h2 style={s.title}>Create Account</h2>
        <p style={s.sub}>Fill in your details to get started.</p>
        <form onSubmit={submit} style={s.form}>
          {fields.map((f) => (
            <div key={f.name}>
              <input style={s.input} name={f.name} type={f.type} placeholder={f.placeholder} value={form[f.name]} onChange={handle} required />
              {errors[f.name] && <p style={s.err}>{errors[f.name]}</p>}
            </div>
          ))}
          <button style={s.btn} disabled={loading}>{loading ? 'Creating account...' : 'Sign up'}</button>
        </form>
        <div style={s.orWrap}>
          <div style={s.orLine} /><span style={s.orText}>OR</span><div style={s.orLine} />
        </div>
        <p style={s.loginText}>Already have an account? <Link to="/login" style={s.loginLink}>Sign in</Link></p>
      </div>
    </div>
  );
}

const s = {
  page: { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'radial-gradient(ellipse at 60% 10%, #1a1a2e 0%, #0a0a0a 70%)', position: 'relative', overflow: 'hidden' },
  glow: { position: 'absolute', top: '-100px', right: '-100px', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(255,255,255,0.06) 0%, transparent 70%)', pointerEvents: 'none' },
  card: { background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '24px', padding: '2.5rem 2rem', width: '100%', maxWidth: '420px', position: 'relative', zIndex: 1 },
  iconWrap: { display: 'flex', justifyContent: 'center', marginBottom: '1rem' },
  icon: { width: '48px', height: '48px', borderRadius: '50%', border: '1.5px dashed rgba(255,255,255,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', color: 'rgba(255,255,255,0.6)' },
  title: { textAlign: 'center', fontSize: '22px', fontWeight: 600, color: '#fff', marginBottom: '6px' },
  sub: { textAlign: 'center', fontSize: '13px', color: 'rgba(255,255,255,0.45)', marginBottom: '1.8rem' },
  form: { display: 'flex', flexDirection: 'column', gap: '10px' },
  input: { padding: '12px 16px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.07)', color: '#fff', fontSize: '13px', outline: 'none', width: '100%' },
  btn: { padding: '13px', borderRadius: '12px', background: '#fff', color: '#000', border: 'none', fontSize: '14px', fontWeight: 600, cursor: 'pointer', marginTop: '4px', fontFamily: 'Poppins, sans-serif' },
  orWrap: { display: 'flex', alignItems: 'center', gap: '10px', margin: '1.2rem 0' },
  orLine: { flex: 1, height: '1px', background: 'rgba(255,255,255,0.1)' },
  orText: { fontSize: '12px', color: 'rgba(255,255,255,0.3)' },
  loginText: { textAlign: 'center', fontSize: '13px', color: 'rgba(255,255,255,0.4)' },
  loginLink: { color: '#fff', fontWeight: 600, textDecoration: 'none' },
  err: { color: '#f87171', fontSize: '11px', marginTop: '4px' },
};