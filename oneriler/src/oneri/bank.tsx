import { useEffect, useState } from 'react';
import { OfflineState, SafeAreaScreen } from '@ds/ui';
import meta from '@ekranlar/Passport/Passport.stories.tsx';
import { Passport } from './bank/Passport.tsx';
import { RestState } from './bank/RestState.tsx';
import './bank.css';

/** Örnekte sayfa bu kez de açılmaz: buton 2,5 saniye bekler, ekran yerinden oynamaz. Süre `OfflineState` hikâyesindekiyle aynıdır. */
function useRetry() {
  const [retrying, setRetrying] = useState(false);
  useEffect(() => {
    if (!retrying) return;
    const timer = setTimeout(() => setRetrying(false), 2500);
    return () => clearTimeout(timer);
  }, [retrying]);
  return { retrying, onRetry: () => setRetrying(true) };
}

/** Bugün: internet var, pasaport sayfası gelmedi. `PassportPage` belgesi böyle der: "Kayıt gelemezse sayfanın yerine `OfflineState` konur." */
export function Once() {
  const retry = useRetry();
  return <Passport {...meta.args} missing={() => <OfflineState size="full" description="Your stamps are still here." {...retry} />} />;
}

/** Öneri: sözü doğru, çizimi başka bir ekran. İnternet olduğu için öbür sayfalar açılır, menü yerinde kalır. */
export function Sonra() {
  const retry = useRetry();
  return (
    <Passport
      {...meta.args}
      missing={(menu) => (
        <SafeAreaScreen key="passport" tone="record" emblem="top-right" width="wide" scroll footer={menu}>
          <RestState title="This page did not open." description="Your stamps are safe." {...retry} />
        </SafeAreaScreen>
      )}
    />
  );
}
