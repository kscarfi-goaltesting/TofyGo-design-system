import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { AppProvider } from '@ds/react';
import '@ds/art/fonts.css';
import '@ds/react/styles.css';
import { Sayfa } from './sayfa/Sayfa.tsx';

createRoot(document.getElementById('kok')!).render(
  <StrictMode>
    <AppProvider audience="adult" locale="tr">
      <Sayfa />
    </AppProvider>
  </StrictMode>,
);
