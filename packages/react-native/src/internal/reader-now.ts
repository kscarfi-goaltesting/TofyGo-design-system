import { useSyncExternalStore } from 'react';
import { AppState } from 'react-native';
import { useNow } from '@ds/core';

const watch = (notify: () => void) => {
  const subscription = AppState.addEventListener('change', notify);
  return () => subscription.remove();
};

/** Okuyanın saati, dakikada bir tazelenir. Uygulama arkada kalınca durur, dönünce hemen tazelenir. */
export const useReaderNow = (live = true): number => useNow(useSyncExternalStore(watch, () => AppState.currentState !== 'background') && live);
