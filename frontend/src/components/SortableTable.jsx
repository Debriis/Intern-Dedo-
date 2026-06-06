import { useState } from 'react';

export default function SortableTable({ columns, data }) {
  const [sortKey, setSortKey] = useState(null);
  const [sortDir, setSortDir] = useState('asc');

  const handleSort = (key) => {
    if (sortKey === key) setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    else { setSortKey(key); setSortDir('asc'); }
  };

  const sorted = [...(data || [])].sort((a, b) => {
    if (!sortKey) return 0;
    const av = a[sortKey] ?? '', bv = b[sortKey] ?? '';
    return sortDir === 'asc' ? String(av).localeCompare(String(bv)) : String(bv).localeCompare(String(av));
  });

  return (
    <div style={{ overflowX: 'auto', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.08)' }}>
      <table style={s.table}>
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.key} style={s.th} onClick={() => handleSort(col.key)}>
                {col.label} <span style={s.sort}>{sortKey === col.key ? (sortDir === 'asc' ? '↑' : '↓') : '↕'}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sorted.length === 0 ? (
            <tr><td colSpan={columns.length} style={s.empty}>No records found</td></tr>
          ) : sorted.map((row, i) => (
            <tr key={i} style={i % 2 === 0 ? s.rowEven : s.rowOdd}>
              {columns.map((col) => (
                <td key={col.key} style={s.td}>
                  {col.render ? col.render(row[col.key], row) : row[col.key] ?? '—'}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const s = {
  table: { width: '100%', borderCollapse: 'collapse', fontSize: '13px' },
  th: { padding: '12px 16px', background: 'rgba(255,255,255,0.06)', textAlign: 'left', cursor: 'pointer', userSelect: 'none', color: 'rgba(255,255,255,0.5)', fontWeight: 500, whiteSpace: 'nowrap', borderBottom: '1px solid rgba(255,255,255,0.08)' },
  td: { padding: '12px 16px', borderBottom: '1px solid rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.85)' },
  rowEven: { background: 'transparent' },
  rowOdd: { background: 'rgba(255,255,255,0.02)' },
  empty: { padding: '24px', textAlign: 'center', color: 'rgba(255,255,255,0.25)' },
  sort: { opacity: 0.4, fontSize: '11px' },
};