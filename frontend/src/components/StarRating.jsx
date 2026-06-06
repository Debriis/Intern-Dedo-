  import { useState } from 'react';

  export default function StarRating({ value = 0, onChange, readonly = false }) {
    const [hovered, setHovered] = useState(0);

    return (
      <div style={{ display: 'flex', gap: 4 }}>
        {[1, 2, 3, 4, 5].map((star) => (
          <span
            key={star}
            onClick={() => !readonly && onChange?.(star)}
            onMouseEnter={() => !readonly && setHovered(star)}
            onMouseLeave={() => !readonly && setHovered(0)}
            style={{
              fontSize: 20,
              cursor: readonly ? 'default' : 'pointer',
              color: star <= (hovered || value) ? '#f59e0b' : '#d1d5db',
              transition: 'color 0.15s',
            }}
          >★</span>
        ))}
      </div>
    );
  }