import './web.css';

export default function LongWay() {
  return (
    <div className="way" lang="en">
      {['b', 'o', 'a', 't'].map((letter, index) => (
        <span key={letter} className="way__tile" data-far={index === 0 || undefined}>
          {letter}
        </span>
      ))}
    </div>
  );
}
