import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { hasCharacter } from '@ds/brand';
import { SoundWelcomeTexts, useMessages, useMoment, useSoundSettings, warnOnce, type SoundWelcomeProps as CoreSoundWelcomeProps } from '@ds/core';
import { SpeakerIcon } from '@ds/icons';
import { Button } from '../Button/Button.tsx';
import { CharacterStage } from '../CharacterStage/CharacterStage.tsx';
import { Heading } from '../Heading/Heading.tsx';
import { Surface } from '../Surface/Surface.tsx';
import { Text } from '../Text/Text.tsx';
import { Waveform } from '../Waveform/Waveform.tsx';
import { TokensContext, useTokens } from '../AppProvider/context.ts';
import { RowContext, useAtLeast } from '../internal/container.tsx';
import type { NativeProps } from '../internal/native-props.ts';
import { useSample } from '../internal/sample.ts';
import { SampleButton } from '../internal/sample-button.tsx';

export interface SoundWelcomeProps extends CoreSoundWelcomeProps, NativeProps {}

export function SoundWelcome({ testID, style, ref, ...props }: SoundWelcomeProps) {
  const full = props.size !== 'md';
  return (
    <Surface ref={ref} testID={testID} tone="welcome" fill={full} rounded={!full} style={style}>
      <Body {...props} />
    </Surface>
  );
}

/** Kırılım yüzeyin genişliğine bakar, bu yüzden yüzeyin içindedir. */
function Body({ onDone, size = 'full', store: own }: CoreSoundWelcomeProps) {
  const messages = useMessages(SoundWelcomeTexts);
  const moment = useMoment();
  const { store } = useSoundSettings(own);
  const sample = useSample(store);
  const [heard, setHeard] = useState(false);
  const t = useTokens();
  const token = t.soundWelcome;
  const full = size === 'full';
  const roomy = useAtLeast('md');
  // Geniş ekranda karakter sorunun yanına geçer ve büyür.
  const beside = useAtLeast(full ? 'lg' : 'md');
  const playing = sample.playing !== undefined;
  // Selam bir kez verilir: örneği duyan çocuğun yanında karakter nefes alır.
  if (playing && !heard) setHeard(true);
  if (!store) warnOnce('sound-welcome:store', 'SoundWelcome bir oynatıcı bulamadı, örnek çalmaz ve seçim saklanmaz. AppProvider\'a `player` ya da SoundWelcome\'a `store` ver.');
  const answer = (on: boolean) => {
    // Soru müziği sormaz: açarken ona dokunulmaz, kapatırken o da susar.
    store?.set(on ? { effects: true, haptics: true } : { effects: false, haptics: false, music: false });
    // Ayar yazıldıktan sonra istenir: açan çocuk cevabını duyar.
    moment('select');
    onDone(on);
  };
  const align = beside ? 'start' : 'center';
  const across = beside ? styles.start : styles.center;
  const low = { ...t, characterStage: { ...t.characterStage, tallest: { ...t.characterStage.tallest, narrow: token.tallest } } };
  return (
    <View style={[full && styles.grow, beside ? styles.beside : styles.stacked, roomy && styles.middle, { gap: token.gap }]}>
      <View style={[styles.art, !beside && styles.wide, beside && full && { flexBasis: t.characterStage.size.xl }]}>
        {hasCharacter ? (
          <TokensContext value={low}>
            <CharacterStage size={full ? 'xl' : 'md'} motion={playing ? 'listen' : heard ? 'breathe' : 'hello'} />
          </TokensContext>
        ) : (
          <Waveform size="lg" tone="inherit" state={playing ? 'playing' : 'idle'} />
        )}
      </View>
      {/* Dar kapta cevaplar altta, başparmağın yanında durur. */}
      <View style={[styles.side, full && !roomy && styles.grow, { gap: token.gap, maxWidth: token.column }]}>
        <RowContext value="aligned">
          <View style={[across, { gap: token.gap }]}>
            <View style={{ gap: token.textGap, maxWidth: '100%' }}>
              <Heading level={full ? 1 : 2} align={align}>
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
          <View style={[across, { gap: token.answerGap }]}>
            <Button variant="secondary" fullWidth moment="step" onPress={() => answer(true)}>
              {messages.on}
            </Button>
            <Button variant="secondary" fullWidth moment="step" onPress={() => answer(false)}>
              {messages.off}
            </Button>
            <Text size="helper" align={align}>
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
  wide: { width: '100%' },
  side: { width: '100%', flexShrink: 1, justifyContent: 'space-between' },
  start: { alignItems: 'flex-start' },
  center: { alignItems: 'center' },
});
