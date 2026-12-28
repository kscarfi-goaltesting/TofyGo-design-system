import { Fragment, useEffect, useRef, useState, type ComponentType, type ReactNode } from 'react';
import { AppProvider, ProcessFrames, SafeAreaScreen, SpellRow, Stack } from '@ds/ui';
import spell from '@belge/components/SpellRow/SpellRow.stories.tsx';
import * as frames from '@belge/components/ProcessFrames/ProcessFrames.stories.tsx';
import { pretendAudio } from '@belge/media/pretend-audio.ts';
import { useOyna } from '../ortak/oyna.ts';
import { UzunYol } from './uzun-yol/UzunYol.tsx';
import './uzun-yol.css';

/** "Oynat"ın iki basışı: önce en uzak harf ("b") yuvasına gider, sonra ilk kart bir yer aşağı iner. */
const presses: [number, (root: HTMLElement) => HTMLElement | undefined][] = [
  [400, (root) => [...root.querySelectorAll<HTMLElement>('.ds-spell-row__tray .ds-letter')].find((tile) => tile.querySelector('.ds-letter__face')?.textContent === 'b')],
  [1400, (root) => root.querySelector<HTMLElement>('.ds-process-frames__item .ds-process-frames__moves button:last-child') ?? undefined],
];

/** İki bileşen, hikâyelerinin kendi verisiyle, tek ekranda. */
function Ekran({ yol: Yol }: { yol: ComponentType<{ children: ReactNode }> | typeof Fragment }) {
  const root = useRef<HTMLDivElement>(null);
  const [round, setRound] = useState(0);
  useEffect(() => {
    if (!round) return;
    const timers = presses.map(([wait, find]) => setTimeout(() => root.current && find(root.current)?.click(), wait));
    return () => timers.forEach(clearTimeout);
  }, [round]);
  useOyna(() => setRound((count) => count + 1));
  return (
    <div ref={root}>
      <AppProvider createAudio={pretendAudio}>
        <SafeAreaScreen key={round}>
          <Yol>
            <Stack gap="lg" align="stretch">
              <Stack align="center">
                <SpellRow {...spell.args} />
              </Stack>
              <ProcessFrames {...frames.default.args} {...frames.Ordering.args} />
            </Stack>
          </Yol>
        </SafeAreaScreen>
      </AppProvider>
    </div>
  );
}

export const Once = () => <Ekran yol={Fragment} />;
export const Sonra = () => <Ekran yol={UzunYol} />;
