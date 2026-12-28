import { useEffect, useEffectEvent, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { hasCharacter } from '@ds/brand';
import { SoundWelcomeTexts, useMessages, useMomentWhenLoaded, useSoundSettings, warnOnce, type SoundWelcomeProps as CoreSoundWelcomeProps } from '@ds/core';
import { SpeakerIcon } from '@ds/icons';
import { Button } from '../Button/Button.tsx';
import { CharacterStage } from '../CharacterStage/CharacterStage.tsx';
import { Heading } from '../Heading/Heading.tsx';
import { Surface } from '../Surface/Surface.tsx';
import { Text } from '../Text/Text.tsx';
import { Waveform } from '../Waveform/Waveform.tsx';
import { TokensContext, useTokens } from '../AppProvider/context.ts';
import { RowContext, useAtLeast, useShort } from '../internal/container.tsx';
import type { NativeProps } from '../internal/native-props.ts';
import { useSample } from '../internal/sample.ts';
import { SampleButton } from '../internal/sample-button.tsx';
import { useTextScale } from '../internal/text-scale.ts';

export interface SoundWelcomeProps extends CoreSoundWelcomeProps, NativeProps {}

export function SoundWelcome({ testID, style, ref, ...props }: SoundWelcomeProps) {
  const { store } = useSoundSettings(props.store);
  const full = props.size !== 'md';
  if (store && !store.channels.includes('effects')) return <Nothing onDone={props.onDone} />;
  return (
    <Surface ref={ref} testID={testID} tone="welcome" fill={full} rounded={!full} style={style}>
      <Body {...props} store={store} />
    </Surface>
  );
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

/** Kırılım yüzeyin genişliğine bakar, bu yüzden yüzeyin içindedir. */
function Body({ onDone, size = 'full', store }: CoreSoundWelcomeProps) {
  const messages = useMessages(SoundWelcomeTexts);
  const moment = useMomentWhenLoaded();
  const sample = useSample(store);
  const [heard, setHeard] = useState(false);
  const t = useTokens();
  const token = t.soundWelcome;
  const full = size === 'full';
  const roomy = useAtLeast('md');
  // Yatay telefon: karakter sorunun yanına geçer, soru küçülür, iki cevap yan yana gelir. Hepsi ilk ekrandadır.
  const short = useShort();
  // Geniş ekranda karakter sorunun yanına geçer ve büyür.
  const beside = useAtLeast(full ? 'lg' : 'md') || short;
  const gap = short ? token.gapShort : token.gap;
  const least = token.answer * Math.max(1, useTextScale(t.button.type.default.fontSize));
  const paired = short && { width: least, flexGrow: 1 };
  const playing = sample.playing !== undefined;
  // Selam bir kez verilir: örneği duyan çocuğun yanında karakter nefes alır.
  if (playing && !heard) setHeard(true);
  if (!store) warnOnce('sound-welcome:store', 'SoundWelcome bir oynatıcı bulamadı, örnek çalmaz ve seçim saklanmaz. AppProvider\'a `player` ya da SoundWelcome\'a `store` ver.');
  const answer = (on: boolean) => {
    // Soru müziği sormaz: açarken ona dokunulmaz, kapatırken o da susar.
    store?.set(on ? { effects: true, haptics: true } : { effects: false, haptics: false, music: false });
    // Ayar yazıldıktan sonra istenir: açan çocuk cevabını duyar.
    if (on) moment('switch-on');
    onDone(on);
  };
  const align = beside ? 'start' : 'center';
  const across = beside ? styles.start : styles.center;
  const low = { ...t, characterStage: { ...t.characterStage, tallest: { ...t.characterStage.tallest, narrow: token.tallest } } };
  return (
    <View style={[full && styles.grow, beside ? styles.beside : styles.stacked, (roomy || short) && styles.middle, { gap }]}>
      <View style={[styles.art, !beside && styles.wide, short ? styles.firm : beside && full && { flexBasis: t.characterStage.size.xl }]}>
        <RowContext value="aligned">
          {hasCharacter ? (
            <TokensContext value={low}>
              <CharacterStage size={full ? 'xl' : 'md'} motion={playing ? 'listen' : heard ? 'breathe' : 'hello'} />
            </TokensContext>
          ) : (
            <Waveform size="lg" tone="inherit" state={playing ? 'playing' : 'idle'} />
          )}
        </RowContext>
      </View>
      {/* Dar kapta cevaplar altta, başparmağın yanında durur. */}
      <View style={[styles.side, full && !roomy && !short && styles.grow, { gap, maxWidth: short ? token.columnShort : token.column }]}>
        <RowContext value="aligned">
          <View style={[across, { gap }]}>
            <View style={{ gap: token.textGap, maxWidth: '100%' }}>
              <Heading level={full ? 1 : 2} size={short ? 'title' : undefined} align={align}>
                {messages.title}
              </Heading>
              <Text align={align}>{messages.body}</Text>
            </View>
            <SampleButton
              icon={SpeakerIcon}
              disabled={!store}
              playing={playing}
              onPress={() => sample.play('effects')}
            >
              {messages.try}
            </SampleButton>
          </View>
          {/* İki cevap aynı ağırlıktadır: biri ana buton olsaydı soru, cevabını da söylerdi. */}
          <View style={[across, short && styles.pair, { gap: token.answerGap }]}>
            <Button variant="secondary" fullWidth moment="step" onPress={() => answer(true)} style={paired}>
              {messages.on}
            </Button>
            <Button variant="secondary" fullWidth moment="step" onPress={() => answer(false)} style={paired}>
              {messages.off}
            </Button>
            <Text size="helper" align={align} style={short && styles.wide}>
              {messages.later}
            </Text>
          </View>
        </RowContext>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  grow: { flexGrow: 1 },
  stacked: { alignItems: 'center' },
  beside: { flexDirection: 'row-reverse', alignItems: 'center' },
  middle: { justifyContent: 'center' },
  art: { flexGrow: 0, flexShrink: 1, alignItems: 'center' },
  firm: { flexShrink: 0 },
  wide: { width: '100%' },
  side: { width: '100%', flexShrink: 1, justifyContent: 'space-between' },
  start: { alignItems: 'flex-start' },
  center: { alignItems: 'center' },
  pair: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'stretch' },
});
