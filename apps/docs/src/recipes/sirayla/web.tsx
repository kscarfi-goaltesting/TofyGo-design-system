import type { CSSProperties } from 'react';
import './web.css';

export default function Toes() {
  return (
    <div className="segments">
      {[0, 1, 2, 3].map((segment) => (
        <span key={segment} className="segment" style={{ '--segment': segment } as CSSProperties} />
      ))}
    </div>
  );
}
