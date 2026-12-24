import type { CSSProperties } from 'react';
import './web.css';

export default function Toes() {
  return (
    <div className="toes">
      {[0, 1, 2, 3].map((toe) => (
        <span key={toe} className="toe" style={{ '--toe': toe } as CSSProperties} />
      ))}
    </div>
  );
}
