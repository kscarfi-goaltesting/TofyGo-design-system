import '@ds/react/styles.css';
import '@ds/art/fonts.css';
import { AppProvider } from '@ds/react';
import App from './App';

export default function Root() {
  return (
    <AppProvider>
      <App />
    </AppProvider>
  );
}
