import { useState } from 'react';

export default function SortableTable({ columns, data }) {
  const [sort, setSort] = useState({ key: null, dir: 'asc' });

  const sorted = [...data].sort((a, b) => {
    if (!sort.key) return 0;
    const aVal = a[sort.key] ?? '';
    const bVal = b[sort.key] ?? '';
    return sort.dir === 'asc'
      ? String(aVal).localeCompare(String(bVal))
      : String(bVal).localeCompare(String(aVal));
  });

  const toggle = (key) =>
    setSort((s) => ({ key, dir: s.key === key && s.dir === 'asc' ? 'desc' : 'asc' }));

  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
        <thead>
          <tr style={{ background: '#f9fafb', borderBottom: '1px solid #e5e7eb' }}>
            {columns.map((col) => (
              <th
                key={col.key}
                onClick={() => toggle(col.key)}
                style={{ padding: '12px 16px', textAlign: 'left', cursor: 'pointer',
                  fontWeight: 500, color: '#374151', userSelect: 'none' }}
              >
                {col.label} {sort.key === col.key ? (sort.dir === 'asc' ? '↑' : '↓') : ''}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sorted.map((row, i) => (
            <tr key={i} style={{ borderBottom: '1px solid #f3f4f6' }}>
              {columns.map((col) => (
                <td key={col.key} style={{ padding: '12px 16px', color: '#374151' }}>
                  {col.render ? col.render(row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}