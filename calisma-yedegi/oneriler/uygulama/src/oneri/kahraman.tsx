import { Default } from '@ekranlar/Welcome/Welcome.stories.tsx';
import { FirstDay } from './kahraman/Welcome.tsx';
import './kahraman.css';

export const Once = () => <>{Default.render!({ onDone: () => {} }, {} as never)}</>;
export const Sonra = () => (
  <div className="on-kahraman">
    <FirstDay onDone={() => {}} />
  </div>
);
