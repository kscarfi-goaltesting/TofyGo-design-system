import '@ds/react/styles.css';
import '@ds/art/fonts.css';
import { ListenIcon } from '@ds/icons';
import { AppProvider, Button } from '@ds/react';

export default function App() {
  return (
    <AppProvider>
      <Button icon={ListenIcon} onPress={() => console.log('Listen')}>
        Listen
      </Button>
    </AppProvider>
  );
}
