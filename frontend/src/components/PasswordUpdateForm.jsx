import { useState } from 'react';
import toast from 'react-hot-toast';
import api from '../api/axios';

export default function PasswordUpdateForm() {
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!/^(?=.*[A-Z])(?=.*[!@#$%^&*()\-={}|,.<>?]).{8,16}$/.test(password)) {
      toast.error('Password: 8-16 chars, 1 uppercase, 1 special character');
      return;
    }
    setLoading(true);
    try {
      await api.put('/users/password', { newPassword: password });
      toast.success('Password updated!');
      setPassword('');
    } catch { toast.error('Failed to update password'); }
    finally { setLoading(false); }
  };

  return (
    <div style={s.card}>
      <h3 style={s.title}>Update Password</h3>
      <form onSubmit={submit} style={s.form}>
        <input style={s.input} type="password" placeholder="New password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <button style={s.btn} disabled={loading}>{loading ? 'Saving...' : 'Update Password'}</button>
      </form>
    </div>
  );
}

const s = {
  card: { background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', padding: '1.5rem', maxWidth: '400px' },
  title: { fontSize: '15px', fontWeight: 600, color: '#fff', marginBottom: '1rem' },
  form: { display: 'flex', flexDirection: 'column', gap: '10px' },
  input: { padding: '11px 14px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.07)', color: '#fff', fontSize: '13px', outline: 'none', fontFamily: 'Poppins, sans-serif' },
  btn: { padding: '11px', borderRadius: '10px', background: '#fff', color: '#000', border: 'none', fontSize: '13px', fontWeight: 600, cursor: 'pointer', fontFamily: 'Poppins, sans-serif' },
};