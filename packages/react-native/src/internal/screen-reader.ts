import { useEffect, useState } from 'react';
import { AccessibilityInfo, Platform } from 'react-native';

/** VoiceOver ya da TalkBack açık mı? Web önizlemesi bunu bilemez ve hep "açık" der; orada kapalı sayılır. */
export function useScreenReader(): boolean {
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (Platform.OS === 'web') return;
    let current = true;
    void AccessibilityInfo.isScreenReaderEnabled().then((enabled) => current && setOn(enabled));
    const listener = AccessibilityInfo.addEventListener('screenReaderChanged', setOn);
    return () => {
      current = false;
      listener.remove();
    };
  }, []);
  return on;
}
