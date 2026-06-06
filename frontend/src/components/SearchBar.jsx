export default function SearchBar({ value, onChange, placeholder }) {
  return (
    <input value={value} onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder || 'Search...'}
      style={{ padding: '10px 16px', borderRadius: 8, border: '1px solid #d1d5db',
        width: 320, fontSize: 14 }} />
  );
}