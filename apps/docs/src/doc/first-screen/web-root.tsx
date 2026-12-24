import '@tofygo/react/styles.css';
import '@tofygo/art/fonts.css';
import { TofyProvider } from '@tofygo/react';
import App from './App';

export default function Root() {
  return (
    <TofyProvider>
      <App />
    </TofyProvider>
  );
}
