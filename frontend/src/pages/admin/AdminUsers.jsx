import { useEffect, useState } from 'react';

import api from '../../api/axios';
import SortableTable from '../../components/SortableTable';
import Navbar from '../../components/Navbar';
import toast from 'react-hot-toast';

const emptyForm = { name: '', email: '', address: '', password: '', role: 'user' };

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState({ name: '', email: '', address: '', role: '' });
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);

  const fetchUsers = () => {
    api.get('/admin/users', { params: search }).then(({ data }) => setUsers(data));
  };

  useEffect(() => {
  api.get('/admin/users', { params: search }).then(({ data }) => setUsers(data));
}, [search]);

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
      await api.post('/admin/users', form);
      toast.success('User created!');
      setForm(emptyForm);
      setShowForm(false);
      fetchUsers();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create user');
    } finally { setLoading(false); }
  };

  const columns = [
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
    { key: 'address', label: 'Address' },
    { key: 'role', label: 'Role', render: (v) => (
      <span style={{ ...s.badge, ...(v === 'admin' ? s.badgeAdmin : v === 'store_owner' ? s.badgeOwner : s.badgeUser) }}>
        {v?.replace('_', ' ')}
      </span>
    )},
  ];

  return (
    <div style={s.page}>
      <Navbar />
      <div style={s.content}>
        <div style={s.header}>
          <div>
            <h1 style={s.title}>Users</h1>
            <p style={s.sub}>{users.length} total users</p>
          </div>
          <button style={s.addBtn} onClick={() => setShowForm(!showForm)}>
            {showForm ? 'Cancel' : '+ Add User'}
          </button>
        </div>

        {showForm && (
          <div style={s.formCard}>
            <h3 style={s.formTitle}>Create new user</h3>
            <form onSubmit={submit} style={s.form}>
              <div style={s.formGrid}>
                {[
                  { name: 'name', placeholder: 'Full name (min 20 chars)', type: 'text' },
                  { name: 'email', placeholder: 'Email', type: 'email' },
                  { name: 'address', placeholder: 'Address', type: 'text' },
                  { name: 'password', placeholder: 'Password', type: 'password' },
                ].map((f) => (
                  <div key={f.name}>
                    <input style={s.input} name={f.name} type={f.type} placeholder={f.placeholder}
                      value={form[f.name]} onChange={(e) => setForm({ ...form, [e.target.name]: e.target.value })} />
                    {errors[f.name] && <p style={s.err}>{errors[f.name]}</p>}
                  </div>
                ))}
                <select style={s.input} value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
                  <option value="user">Normal User</option>
                  <option value="admin">Admin</option>
                  <option value="store_owner">Store Owner</option>
                </select>
              </div>
              <button style={s.submitBtn} disabled={loading}>{loading ? 'Creating...' : 'Create User'}</button>
            </form>
          </div>
        )}

        <div style={s.filterRow}>
          {['name', 'email', 'address', 'role'].map((f) => (
            <input key={f} placeholder={`Filter by ${f}`} value={search[f]}
              onChange={(e) => setSearch({ ...search, [f]: e.target.value })}
              style={s.filterInput} />
          ))}
        </div>

        <SortableTable columns={columns} data={users} />
      </div>
    </div>
  );
}

const s = {
  page: { minHeight: '100vh', background: '#0a0a0a' },
  content: { maxWidth: '1060px', margin: '0 auto', padding: '2.5rem 2rem' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' },
  title: { fontSize: '26px', fontWeight: 700, color: '#fff', marginBottom: '4px' },
  sub: { fontSize: '13px', color: 'rgba(255,255,255,0.4)', margin: 0 },
  addBtn: { padding: '10px 20px', borderRadius: '10px', background: '#fff', color: '#000', border: 'none', fontSize: '13px', fontWeight: 600, cursor: 'pointer', fontFamily: 'Poppins, sans-serif' },
  formCard: { background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px', padding: '1.5rem', marginBottom: '1.5rem' },
  formTitle: { fontSize: '15px', fontWeight: 600, color: '#fff', marginBottom: '1rem' },
  form: { display: 'flex', flexDirection: 'column', gap: '12px' },
  formGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' },
  input: { width: '100%', padding: '10px 14px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.06)', color: '#fff', fontSize: '13px', outline: 'none', fontFamily: 'Poppins, sans-serif', boxSizing: 'border-box' },
  submitBtn: { padding: '11px', borderRadius: '10px', background: '#fff', color: '#000', border: 'none', fontSize: '13px', fontWeight: 600, cursor: 'pointer', fontFamily: 'Poppins, sans-serif', alignSelf: 'flex-start', paddingLeft: '24px', paddingRight: '24px' },
  filterRow: { display: 'flex', gap: '10px', marginBottom: '16px', flexWrap: 'wrap' },
  filterInput: { padding: '9px 14px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)', color: '#fff', fontSize: '13px', outline: 'none', fontFamily: 'Poppins, sans-serif' },
  badge: { padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 500, textTransform: 'capitalize' },
  badgeAdmin: { background: 'rgba(139,92,246,0.15)', color: '#a78bfa' },
  badgeOwner: { background: 'rgba(245,158,11,0.15)', color: '#fbbf24' },
  badgeUser: { background: 'rgba(34,197,94,0.15)', color: '#4ade80' },
  err: { color: '#f87171', fontSize: '11px', marginTop: '3px' },
};