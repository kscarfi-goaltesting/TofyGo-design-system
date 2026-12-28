import { useEffect, useEffectEvent, useId, useState } from 'react';
import { hasCharacter } from '@ds/brand';
import { SoundWelcomeTexts, useMessages, useMomentWhenLoaded, useSoundSettings, warnOnce, type SoundWelcomeProps as CoreSoundWelcomeProps } from '@ds/core';
import { SpeakerIcon } from '@ds/icons';
import { Button } from '../Button/Button.tsx';
import { CharacterStage } from '../CharacterStage/CharacterStage.tsx';
import { Heading } from '../Heading/Heading.tsx';
import { Surface } from '../Surface/Surface.tsx';
import { Text } from '../Text/Text.tsx';
import { Waveform } from '../Waveform/Waveform.tsx';
import { cx } from '../internal/cx.ts';
import { useSample } from '../internal/sample.ts';
import { SampleButton } from '../internal/sample-button.tsx';
import type { WebProps } from '../internal/web-props.ts';

export interface SoundWelcomeProps extends CoreSoundWelcomeProps, WebProps<HTMLElement> {}

export function SoundWelcome(props: SoundWelcomeProps) {
  const { store } = useSoundSettings(props.store);
  return store && !store.channels.includes('effects') ? <Nothing onDone={props.onDone} /> : <Ask {...props} store={store} />;
}

/** Efekt sesi olmayan uygulamada sorulacak bir şey yoktur. Soru atlanır, akış takılmaz. */
function Nothing({ onDone }: Pick<SoundWelcomeProps, 'onDone'>) {
  warnOnce('sound-welcome:silent', 'SoundWelcome çizilmedi: oynatıcıda efekt sesi yok, sorulacak bir şey de yok. `onDone(false)` çalıştı; bu ekranı akıştan çıkarabilirsin.');
  const skip = useEffectEvent(() => onDone(false));
  useEffect(() => {
    const timer = setTimeout(skip);
    return () => clearTimeout(timer);
  }, []);
  return null;
}

function Ask({ onDone, size = 'full', store, testID, className, id, ref }: SoundWelcomeProps) {
  const messages = useMessages(SoundWelcomeTexts);
  const moment = useMomentWhenLoaded();
  const sample = useSample(store);
  const [heard, setHeard] = useState(false);
  const titleId = useId();
  const full = size === 'full';
  const playing = sample.playing !== undefined;
  // Selam bir kez verilir: örneği duyan çocuğun yanında karakter nefes alır.
  if (playing && !heard) setHeard(true);
  warnOnce(!store && 'sound-welcome:store', 'SoundWelcome bir oynatıcı bulamadı, örnek çalmaz ve seçim saklanmaz. AppProvider\'a `player` ya da SoundWelcome\'a `store` ver.');
  const answer = (on: boolean) => {
    // Soru müziği sormaz: açarken ona dokunulmaz, kapatırken o da susar.
    store?.set(on ? { effects: true, haptics: true } : { effects: false, haptics: false, music: false });
    // Ayar yazıldıktan sonra istenir: açan çocuk cevabını duyar.
    if (on) moment('switch-on');
    onDone(on);
  };
  return (
    <section ref={ref} id={id} className={cx('ds-sound-welcome', className)} data-size={size} data-testid={testID} aria-labelledby={titleId}>
      <Surface tone="welcome" fill={full} rounded={!full}>
        <div className="ds-sound-welcome__body">
          <div className="ds-sound-welcome__art">
            {hasCharacter ? (
              <CharacterStage size={full ? 'fill' : 'lg'} motion={playing ? 'listen' : heard ? 'breathe' : 'hello'} />
            ) : (
              <Waveform size="lg" tone="inherit" state={playing ? 'playing' : 'idle'} />
            )}
          </div>
          <div className="ds-sound-welcome__side">
            <div className="ds-sound-welcome__ask">
              <div className="ds-sound-welcome__text">
                <Heading level={full ? 1 : 2} id={titleId}>
                  {messages.title}
                </Heading>
                <Text>{messages.body}</Text>
              </div>
              <SampleButton
                icon={SpeakerIcon}
                disabled={!store}
                playing={playing}
                onPress={() => sample.play('effects')}
              >
                {messages.try}
              </SampleButton>
            </div>
            {/* İki cevap aynı ağırlıktadır: biri ana buton olsaydı soru, cevabını da söylerdi. */}
            <div className="ds-sound-welcome__answers">
              <Button variant="secondary" fullWidth moment="step" onPress={() => answer(true)}>
                {messages.on}
              </Button>
              <Button variant="secondary" fullWidth moment="step" onPress={() => answer(false)}>
                {messages.off}
              </Button>
              <Text size="helper">{messages.later}</Text>
            </div>
          </div>
        </div>
      </Surface>
    </section>
  );
}
