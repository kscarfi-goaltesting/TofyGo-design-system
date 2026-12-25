import type { ReactNode } from 'react';
import type { MessageOverrides } from '../messages/index.ts';
import type { Locale } from '../logic/locale.ts';
import type { CreateAudio, CreateVideo } from '../logic/audio-player.ts';
import type { WriteClipboard } from '../logic/copy.ts';
import type { Player } from '../logic/effects.ts';
import type { CreateSpeech } from '../logic/speech.ts';
import type { ThemeChoice } from './ThemeSwitch.ts';

/** Uygulamanın en dışında bir kez durur. İçeride ikinci kez kullanılınca yalnızca verilen değerleri değiştirir. */
export interface AppProviderProps {
  /** Uygulamanın tamamı ya da ayarı değişen bölüm. */
  children: ReactNode;
  /** `auto` cihazın ayarına uyar. En dışta verilmezse `auto`. */
  theme?: ThemeChoice | undefined;
  /** Kitle: varsayılan boyları, başlık boyunu ve satır uzunluğunu belirler. En dışta verilmezse `child`. */
  audience?: 'child' | 'adult' | undefined;
  /** `auto` cihazın ayarına uyar. */
  contrast?: 'normal' | 'high' | 'auto' | undefined;
  /** `auto` cihazın hareket ayarına uyar. `reduce` hareketi her zaman azaltır. */
  motion?: 'auto' | 'reduce' | undefined;
  /** Hazır sözlerin dili: buton, ileti ve ekran okuyucu metni. Sizin yazdığınız soru ve şıklar değişmez, İngilizce kalır. */
  locale?: Locale | undefined;
  /** Hazır metinlerden değiştirilenler. */
  messages?: MessageOverrides | undefined;
  /** Efekt sesleri ve titreşim: `createPlayer()` sonucu verilir. Verilmezse ikisi de yoktur. Kelime çalarken ve çocuk konuşurken susar. */
  player?: Player | undefined;
  /** Kelime ve hikâye sesini çalan parça. Web'de verilmezse tarayıcının kendi çalıcısı kullanılır; native'de uygulama verir. */
  createAudio?: CreateAudio | undefined;
  /** Yalnızca native: videoyu oynatan parça, örneğin expo-video ile. Web'de tarayıcının kendi oynatıcısı kullanılır. */
  createVideo?: CreateVideo | undefined;
  /** Mikrofonu dinleyen parça. SpeakButton kullanılıyorsa verilir. */
  createSpeech?: CreateSpeech | undefined;
  /** Panoya yazan işlev. Web'de verilmezse tarayıcının panosu kullanılır; native'de CopyButton için verilir: `clipboard={Clipboard.setStringAsync}`. */
  clipboard?: WriteClipboard | undefined;
}
