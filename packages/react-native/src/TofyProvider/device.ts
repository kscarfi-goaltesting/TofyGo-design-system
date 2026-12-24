import { useSyncExternalStore } from 'react';
import { AccessibilityInfo, Appearance, Platform } from 'react-native';

/** Cihazın kendi ayarları. Kullanıcı ayarı değiştirince ekran hemen uyar. */
export interface DeviceSettings {
  theme: 'light' | 'dark';
  contrast: 'normal' | 'high';
  reducedMotion: boolean;
}

let settings: DeviceSettings = { theme: Appearance.getColorScheme() === 'dark' ? 'dark' : 'light', contrast: 'normal', reducedMotion: false };
const listeners = new Set<() => void>();
let stop: (() => void) | undefined;

const change = (next: Partial<DeviceSettings>) => {
  const merged = { ...settings, ...next };
  if (merged.theme === settings.theme && merged.contrast === settings.contrast && merged.reducedMotion === settings.reducedMotion) return;
  settings = merged;
  listeners.forEach((listener) => listener());
};

function start(): () => void {
  const contrast = (on: boolean) => change({ contrast: on ? 'high' : 'normal' });
  const reducedMotion = (on: boolean) => change({ reducedMotion: on });
  change({ theme: Appearance.getColorScheme() === 'dark' ? 'dark' : 'light' });
  const subscriptions = [
    Appearance.addChangeListener(({ colorScheme }) => change({ theme: colorScheme === 'dark' ? 'dark' : 'light' })),
    AccessibilityInfo.addEventListener('reduceMotionChanged', reducedMotion),
  ];
  void AccessibilityInfo.isReduceMotionEnabled().then(reducedMotion);
  // Yüksek kontrastın adı iki platformda ayrıdır: iOS "Increase Contrast", Android "High contrast text".
  if (Platform.OS === 'ios') {
    subscriptions.push(AccessibilityInfo.addEventListener('darkerSystemColorsChanged', contrast));
    void AccessibilityInfo.isDarkerSystemColorsEnabled().then(contrast);
  } else if (Platform.OS === 'android') {
    subscriptions.push(AccessibilityInfo.addEventListener('highTextContrastChanged', contrast));
    void AccessibilityInfo.isHighTextContrastEnabled().then(contrast);
  }
  return () => subscriptions.forEach((subscription) => subscription?.remove());
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  stop ??= start();
  return () => {
    listeners.delete(listener);
    if (listeners.size > 0) return;
    stop?.();
    stop = undefined;
  };
};

export const useDevice = (): DeviceSettings => useSyncExternalStore(subscribe, () => settings, () => settings);
