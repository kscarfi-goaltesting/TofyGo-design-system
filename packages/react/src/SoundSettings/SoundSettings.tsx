import { soundChannels, SoundSettingsTexts, useMessages, useSoundSettings, warnOnce, type SoundChannel, type SoundSettingsProps as CoreSoundSettingsProps } from '@ds/core';
import { ListenIcon, MusicIcon, SpeakerIcon, VibrationIcon, type IconData } from '@ds/icons';
import { Icon } from '../Icon/Icon.tsx';
import { Switch } from '../Switch/Switch.tsx';
import { cx } from '../internal/cx.ts';
import { useSample } from '../internal/sample.ts';
import { SampleButton } from '../internal/sample-button.tsx';
import type { WebProps } from '../internal/web-props.ts';

export interface SoundSettingsProps extends CoreSoundSettingsProps, WebProps<HTMLDivElement> {}

const icons: Record<SoundChannel, IconData> = { effects: SpeakerIcon, haptics: VibrationIcon, music: MusicIcon };

export function SoundSettings({ store: own, testID, className, id, ref }: SoundSettingsProps) {
  const messages = useMessages(SoundSettingsTexts);
  const { store, values } = useSoundSettings(own);
  const sample = useSample(store);
  const shown = soundChannels.filter((channel) => !store || store.channels.includes(channel) || store.missing?.includes(channel));
  warnOnce(!store && 'sound-settings:store', 'SoundSettings bir oynatıcı bulamadı, anahtarlar kapalı duruyor. AppProvider\'a `player` ya da SoundSettings\'e `store` ver.');
  return (
    <div ref={ref} id={id} className={cx('ds-sound-settings', className)} data-testid={testID}>
      <div className="ds-sound-settings__rows">
        {shown.map((channel) => {
          const name = messages[channel];
          // Cihazda olmayan kanal gizlenmez: kişi ayarı arayıp durmaz, neden olmadığını okur.
          if (store?.missing?.includes(channel)) return <Note key={channel} icon={icons[channel]} name={name} text={messages.unavailable} />;
          return (
            <div key={channel} className="ds-sound-settings__row">
              <SampleButton size="md" icon={icons[channel]} accessibilityLabel={messages.tryChannel(name)} disabled={!store} playing={sample.playing === channel} onPress={() => sample.play(channel)}>
                {messages.try}
              </SampleButton>
              <div className="ds-sound-settings__switch">
                <Switch label={name} description={messages[`${channel}Hint`]} checked={values[channel]} onChange={(on) => store?.set({ [channel]: on })} disabled={!store} />
              </div>
            </div>
          );
        })}
        <Note icon={ListenIcon} text={messages.words} />
      </div>
    </div>
  );
}

/** Butonu ve anahtarı olmayan satır. İkonu, öbür satırlarda butonun durduğu yerdedir. */
function Note({ icon, name, text }: { icon: IconData; name?: string; text: string }) {
  return (
    <p className="ds-sound-settings__row ds-sound-settings__note">
      {name && <span className="ds-sound-settings__name">{name} </span>}
      <span className="ds-sound-settings__icon">
        <Icon icon={icon} tone="soft" />
      </span>
      <span className="ds-sound-settings__text">{text}</span>
    </p>
  );
}
