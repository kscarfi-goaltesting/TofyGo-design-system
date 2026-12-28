import { useEffect, useEffectEvent, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { FloatArea } from './float.tsx';

const listeners = new Set<() => void>();

/** Uygulamanın kökünde bir kez durur: her dokunuşu görür, hiçbirini almaz. */
export function InterruptArea({ children }: { children: ReactNode }) {
  return (
    <View
      style={styles.area}
      onStartShouldSetResponderCapture={() => {
        listeners.forEach((listener) => listener());
        return false;
      }}
    >
      <FloatArea>{children}</FloatArea>
    </View>
  );
}

/** Hareket sürerken ekrana dokunulursa haber verir. Dokunuş hareketi son durumuna getirir. */
export function useInterrupt(active: boolean, onInterrupt: () => void): void {
  const interrupt = useEffectEvent(onInterrupt);
  useEffect(() => {
    if (!active) return;
    const listener = () => interrupt();
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }, [active]);
}

const styles = StyleSheet.create({ area: { flex: 1 } });
