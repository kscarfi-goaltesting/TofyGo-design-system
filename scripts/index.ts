// İki kütüphanenin index.ts dosyasını ve web'in styles.css dosyasını klasörlerden, çekirdeğin sürelerini token'lardan, ses eşleşmesini markadan ve bileşenlerden üretir. Elle yazılmaz.
//   node scripts/index.ts           yazar
//   node scripts/index.ts --check   güncel değilse hata verir
//   node scripts/index.ts --stage   yalnızca depoya eklenmiş bileşenlerle üretip commit'e ekler; başkasının yarım bileşeni dışa verilmez
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { root } from './lib/components.ts';
import { soundTable } from './lib/sound-table.ts';
import { defaultSizeFile, timingFile } from './lib/timing.ts';

const note = 'scripts/index.ts yazar, elle değiştirme.';
/** Ekranı kuranın kullandığı kancalar ve tipler. İki kütüphaneden de gelir; `@ds/core` ayrıca kurulmaz. */
const kit = [
  `export { acceptNames, answerTimeline, commonTexts, createToastQueue, dealLetters, dealMemoryCards, enMessages, formatDay, formatDuration, formatFileSize, formatNumber, formatPercent, hasScene, searchItems, shuffle, sortPickedFiles, today, trMessages, useAnswerFlow, useAudioPlayer, useCelebration, useDayDone, useDisclosure, useFileUpload, useForm, useFormError, useHiddenObjects, useJourney, useLoadingDelay, useMatchPairs, useMemoryGame, useMessages, useMoment, usePagination, useReorder, useSelection, useSkillProgress, useSoundSettings, useSpeaking, useSpeech, useSpell, useSpokenPart, useStepper, useStopwatch } from '@ds/core';`,
  `export type { AnswerFlow, AnswerFlowOptions, AudioAdapter, AudioAdapterEvent, CreateAudio, CreateSpeech, CreateVideo, DayRange, DayString, FilterValue, FormErrors, FormProblem, Instant, Locale, MemoryCard, MessageOverrides, Messages, MomentName, Player, Skill, SpeechAdapter, SoundChannel, SoundSettingsStore, SpeechAdapterEvent, TimeString, ToastQueue, ToastShowOptions, CharacterMotion, VideoAdapter, WriteClipboard } from '@ds/core';`,
  // Prop'larda geçen yardımcı tipler: TableColumn, NavigationItem, ButtonVariant… `XProps` kütüphanenin kendi tipidir.
  `export type { ${helperTypes().join(', ')} } from '@ds/core';`,
  `export type { CityName, NeighbourName, WordName } from '@ds/art';`,
  `export { hasCharacter } from '@ds/brand';`,
];
function helperTypes(): string[] {
  const folder = `${root}packages/core/src/components/`;
  const names = readdirSync(folder).flatMap((file) => [...readFileSync(folder + file, 'utf8').matchAll(/^export (?:interface|type) (\w+)/gm)].map((found) => found[1]!));
  return names.filter((name) => !name.endsWith('Props')).sort();
}
const heads = {
  react: [`export { useApp, useScope, type AppContextValue } from './AppProvider/context.ts';`, `export { useReducedMotion } from './internal/reduced-motion.ts';`, `export { useAtLeast } from './internal/at-least.ts';`, `export { useAudio } from './internal/use-audio.ts';`],
  'react-native': [`export { useApp, useTokens, useReducedMotion, type AppContextValue } from './AppProvider/context.ts';`, `export { useAtLeast } from './internal/container.tsx';`, `export { useAudio } from './internal/use-audio.ts';`, `export { createStyles } from './internal/styles.ts';`, `export * from './internal/motion.ts';`],
};
/** Ortak parçaların stilleri bileşenlerden önce gelir. */
const internals = ['base', 'press', 'mark', 'emblem', 'art', 'field', 'overlay'];
/** Bileşenlerin değerini ezen ortak parça en sonda gelir. */
const last = ['pill'];

const staging = process.argv.includes('--stage');
const git = (args: string[], input?: string) => execFileSync('git', args, { cwd: root, encoding: 'utf8', input }).trim();
const tracked = staging ? new Set(git(['ls-files', 'packages/react/src', 'packages/react-native/src']).split('\n')) : null;
const present = (path: string) => (tracked ? tracked.has(path) : existsSync(root + path));

const folders = (pkg: string, file: (name: string) => string) =>
  readdirSync(`${root}packages/${pkg}/src`, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && /^[A-Z]/.test(entry.name) && present(`packages/${pkg}/src/${entry.name}/${file(entry.name)}`))
    .map((entry) => entry.name)
    .sort();

export function buildIndexes(): Record<string, string> {
  const files: Record<string, string> = { 'packages/core/src/logic/timing.ts': timingFile(), 'packages/core/src/logic/default-size.ts': defaultSizeFile(), 'docs/son-tur/ses-eslesmesi.md': soundTable(present) };
  for (const [pkg, head] of Object.entries(heads)) {
    const names = folders(pkg, (name) => `${name}.tsx`);
    files[`packages/${pkg}/src/index.ts`] = [`// ${note}`, ...kit, ...head, ...names.map((name) => `export * from './${name}/${name}.tsx';`), ''].join('\n');
  }
  const shared = readdirSync(`${root}packages/react/src/internal`).filter((file) => file.endsWith('.css') && present(`packages/react/src/internal/${file}`)).map((file) => file.slice(0, -4));
  const rest = shared.filter((name) => ![...internals, ...last].includes(name)).sort();
  const styles = folders('react', (name) => `${name}.css`);
  files['packages/react/src/styles.css'] = [`/* ${note} */`, `@import '@ds/tokens/tokens.css';`, ...[...internals, ...rest].map((name) => `@import './internal/${name}.css';`), ...styles.map((name) => `@import './${name}/${name}.css';`), ...last.map((name) => `@import './internal/${name}.css';`), ''].join('\n');
  return files;
}

const stale = () => Object.entries(buildIndexes()).filter(([file, text]) => !existsSync(root + file) || readFileSync(root + file, 'utf8') !== text);

/** Yalnızca değişen dosyayı yazar; Storybook boşuna yenilenmez. */
export function writeIndexes(): string[] {
  const changed = stale();
  for (const [file, text] of changed) writeFileSync(root + file, text);
  return changed.map(([file]) => file);
}

if (import.meta.main) {
  if (staging) {
    for (const [file, text] of Object.entries(buildIndexes())) git(['update-index', '--add', '--cacheinfo', `100644,${git(['hash-object', '-w', '--stdin'], text)},${file}`]);
    console.log('Dizin dosyaları commit için hazır.');
  } else if (process.argv.includes('--check')) {
    const changed = stale();
    if (changed.length) throw new Error(`Güncel değil: ${changed.map(([file]) => file).join(', ')}. node scripts/index.ts çalıştır.`);
    console.log('Dizin dosyaları güncel.');
  } else console.log(writeIndexes().join('\n') || 'Dizin dosyaları zaten güncel.');
}
