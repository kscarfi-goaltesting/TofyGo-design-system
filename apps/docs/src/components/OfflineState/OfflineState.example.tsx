import { useState } from 'react';
import { Heading, OfflineState } from '@tofygo/ui';

/** `load` şehri getirir; bağlantı yoksa `false` döner. */
export default function Example({ load = () => new Promise<boolean>((done) => setTimeout(() => done(true), 1500)) }: { load?: () => Promise<boolean> }) {
  const [state, setState] = useState<'offline' | 'retrying' | 'ready'>('offline');
  const retry = async () => {
    setState('retrying');
    setState((await load()) ? 'ready' : 'offline');
  };
  if (state === 'ready') return <Heading level={1}>London</Heading>;
  return <OfflineState size="full" description="Your stamps are still here." retrying={state === 'retrying'} onRetry={retry} />;
}
