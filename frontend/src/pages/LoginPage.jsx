import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async () => {
    try {
      const { data } = await api.post('/auth/login', form);
      login(data);
      if (data.role === 'admin') navigate('/admin');
      else if (data.role === 'store_owner') navigate('/owner');
      else navigate('/stores');
    } catch (e) {
      toast.error(e.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f9fafb', display: 'flex',
      alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ background: '#fff', padding: 40, borderRadius: 20,
        border: '1px solid #e5e7eb', width: 360, boxShadow: '0 4px 24px rgba(0,0,0,0.06)' }}>
        <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 8 }}>Welcome back</h1>
        <p style={{ color: '#6b7280', marginBottom: 28, fontSize: 14 }}>Sign in to Stuffsus</p>
        <input placeholder="Email" type="email" value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          style={inputStyle} />
        <input placeholder="Password" type="password" value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          style={inputStyle} />
        <button onClick={handleSubmit} style={btnStyle}>Sign in</button>
        <p style={{ textAlign: 'center', fontSize: 13, color: '#6b7280', marginTop: 16 }}>
          No account? <Link to="/register" style={{ color: '#111', fontWeight: 500 }}>Register</Link>
        </p>
      </div>
    </div>
  );
}

const inputStyle = {
  width: '100%', padding: '10px 14px', borderRadius: 8, border: '1px solid #d1d5db',
  marginBottom: 12, fontSize: 14, boxSizing: 'border-box',
};
const btnStyle = {
  width: '100%', padding: '11px 0', background: '#111', color: '#fff',
  borderRadius: 8, border: 'none', fontWeight: 600, cursor: 'pointer', fontSize: 14,
};