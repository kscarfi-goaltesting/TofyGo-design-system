import { useState } from 'react';
import './web.css';

export default function Flip() {
  const [flipped, setFlipped] = useState(false);

  return (
    <button type="button" className="flip" aria-pressed={flipped} aria-label="Umbrella card" onClick={() => setFlipped(!flipped)}>
      <span className="flip__card">
        <span className="flip__side">umbrella</span>
        <span className="flip__side">şemsiye</span>
      </span>
    </button>
  );
}
