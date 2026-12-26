import { useState } from 'react';
import { StyleSheet, Text, View, type LayoutChangeEvent } from 'react-native';
import { soundChannels, SoundSettingsTexts, useMessages, useSoundSettings, warnOnce, type SoundChannel, type SoundSettingsProps as CoreSoundSettingsProps } from '@ds/core';
import { ListenIcon, MusicIcon, SpeakerIcon, VibrationIcon, type IconData } from '@ds/icons';
import { Divider } from '../Divider/Divider.tsx';
import { Icon } from '../Icon/Icon.tsx';
import { Switch } from '../Switch/Switch.tsx';
import { useTokens } from '../AppProvider/context.ts';
import { ContainerScope, restOfRow, useBasisItem, useContainer } from '../internal/container.tsx';
import { BesideLine } from '../internal/line-box.tsx';
import type { NativeProps } from '../internal/native-props.ts';
import { useSample } from '../internal/sample.ts';
import { SampleButton } from '../internal/sample-button.tsx';

export interface SoundSettingsProps extends CoreSoundSettingsProps, NativeProps {}

const icons: Record<SoundChannel, IconData> = { effects: SpeakerIcon, haptics: VibrationIcon, music: MusicIcon };

export function SoundSettings({ store: own, testID, style, ref }: SoundSettingsProps) {
  const messages = useMessages(SoundSettingsTexts);
  const { store, values } = useSoundSettings(own);
  const sample = useSample(store);
  const shown = soundChannels.filter((channel) => !store || store.channels.includes(channel) || store.missing?.includes(channel));
  const t = useTokens();
  const place = useBasisItem(t.size.content.narrow);
  const { reached, onLayout } = useContainer();
  const [column, setColumn] = useState(0);
  const token = t.soundSettings;
  // Geniş kapta buton satırın başına geçer; anahtar sonda, ayarların öbür anahtarlarıyla aynı hizada kalır.
  const wide = reached.includes('sm');
  const measure = (event: LayoutChangeEvent) => setColumn(event.nativeEvent.layout.width);
  if (!store) warnOnce('sound-settings:store', 'SoundSettings bir oynatıcı bulamadı, anahtarlar kapalı duruyor. AppProvider\'a `player` ya da SoundSettings\'e `store` ver.');
  const note = { wide, column };
  return (
    <View ref={ref} testID={testID} onLayout={onLayout} style={[{ gap: token.rowGap, maxWidth: token.maxWidth }, place, style]}>
      <ContainerScope reached={reached}>
        {shown.map((channel, index) => {
          const name = messages[channel];
          return [
            index > 0 && <Divider key={`${channel}-line`} />,
            // Cihazda olmayan kanal gizlenmez: kişi ayarı arayıp durmaz, neden olmadığını okur.
            store?.missing?.includes(channel) ? (
              <Note key={channel} {...note} icon={icons[channel]} name={name} text={messages.unavailable} />
            ) : (
              // Alttaki pay, üstte anahtarın kendi payı kadardır: yazı ve buton çizgilerden aynı uzaklıkta durur.
              <View key={channel} style={wide ? [styles.beside, { gap: token.columnGap }] : { flexDirection: 'column-reverse', gap: token.gap, paddingBottom: t.choice.paddingBlock }}>
                <View onLayout={wide ? measure : undefined}>
                  <SampleButton size="md" icon={icons[channel]} accessibilityLabel={messages.tryChannel(name)} disabled={!store} playing={sample.playing === channel} onPress={() => sample.play(channel)}>
                    {messages.try}
                  </SampleButton>
                </View>
                <View style={wide && restOfRow}>
                  <Switch label={name} description={messages[`${channel}Hint`]} checked={values[channel]} onChange={(on) => store?.set({ [channel]: on })} disabled={!store} />
                </View>
              </View>
            ),
          ];
        })}
        {/* Söz bir ayar değildir, çizgisi yoktur. */}
        <Note {...note} icon={ListenIcon} text={messages.words} />
      </ContainerScope>
    </View>
  );
}

/** Butonu ve anahtarı olmayan satır. İkonu, öbür satırlarda butonun durduğu yerdedir. */
function Note({ icon, name, text, wide, column }: { icon: IconData; name?: string; text: string; wide: boolean; column: number }) {
  const t = useTokens();
  const token = t.soundSettings;
  const title = name && <Text style={[t.choice.type.md, { color: t.text.default }]}>{name}</Text>;
  const drawn = <Icon icon={icon} tone="soft" />;
  const between = wide && name;
  return (
    <View accessible style={{ gap: token.gap, paddingVertical: t.choice.paddingBlock }}>
      {!wide && title}
      <View style={[styles.note, { gap: wide ? token.columnGap : token.gap }]}>
        {/* İkon yazının ilk satırıyla ortalanır; ad da yanındaysa ikisinin ortasında durur. */}
        <View style={[styles.icon, wide && { minWidth: column }, between && styles.between]}>{between ? drawn : <BesideLine type={t.type.helper}>{drawn}</BesideLine>}</View>
        <View style={[restOfRow, { gap: t.choice.textGap }]}>
          {wide && title}
          <Text style={[t.type.helper, { color: t.text.soft }]}>{text}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  beside: { flexDirection: 'row', alignItems: 'center' },
  note: { flexDirection: 'row' },
  // Yan yana dizilir: `BesideLine` kendini satırın üstüne yaslar, sütunda bu sola yaslanmak olurdu.
  icon: { flexDirection: 'row', justifyContent: 'center' },
  between: { alignItems: 'center' },
});
