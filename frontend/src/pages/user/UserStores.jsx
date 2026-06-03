import { useEffect, useState } from 'react';
import api from '../../api/axios';
import ProductCard from '../../components/ProductCard';
import SearchBar from '../../components/SearchBar';
import { useAuth } from '../../context/AuthContext';

export default function UserStores() {
  const [stores, setStores] = useState([]);
  const [userRatings, setUserRatings] = useState({});
  const [search, setSearch] = useState('');
  const { user, logout } = useAuth();

  useEffect(() => {
    api.get('/stores', { params: { name: search } }).then(({ data }) => setStores(data));
  }, [search]);

  const handleRate = async (storeId, value) => {
    await api.post(`/ratings/store/${storeId}`, { value });
    setUserRatings((r) => ({ ...r, [storeId]: value }));
  };

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: 40 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 32 }}>
        <h1 style={{ fontSize: 28, fontWeight: 700 }}>Shop</h1>
        <button onClick={logout} style={{ padding: '8px 20px', border: '1px solid #d1d5db',
          borderRadius: 8, cursor: 'pointer', background: '#fff' }}>Logout</button>
      </div>
      <input placeholder="Search stores..." value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: '10px 16px', borderRadius: 8, border: '1px solid #d1d5db',
          width: 320, fontSize: 14, marginBottom: 28 }} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20 }}>
        {stores.map((store) => (
          <ProductCard
            key={store.id}
            store={store}
            userRating={userRatings[store.id] || 0}
            onRate={handleRate}
          />
        ))}
      </div>
    </div>
  );
}