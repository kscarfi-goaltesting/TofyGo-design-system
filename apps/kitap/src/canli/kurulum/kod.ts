// Sayfadaki kod kutuları. Telefondaki ekran bunlardan derlenir: kod değişince ekran da değişir, kurulamazsa derleme düşer.
import type { Virtual } from '../paket.ts';

/** Bir dosyanın sayfadaki bir hâli. */
export interface Version {
  file: 'questions.ts' | 'QuestionScreen.tsx';
  code: string;
  /** Sekmedeki tam kod. Adım değildir: soruları kendi içindedir. */
  whole: boolean;
}
const box = /\{% code title="(questions\.ts|QuestionScreen\.tsx)" %\}\n```tsx\n([\s\S]*?)\n```/g;
export const versionsIn = (source: string): Version[] =>
  [...source.matchAll(box)].map(({ 1: file, 2: code, index }) => ({ file: file as Version['file'], code: code!, whole: /\{% tab title="[^"]+" %\}\s*$/.test(source.slice(0, index)) }));

/** `now` içinde olup `before` içinde olmayan satırlar, sırayla. Girintisi değişen satır yeni sayılmaz. */
export function newLines(before: string, now: string): Set<number> {
  const [old, next] = [before, now].map((code) => (code ? code.split('\n').map((line) => line.trim()) : []));
  // En uzun ortak dizi: iki dosyanın da kısa olduğu yerde tablo yeter.
  const common = Array.from({ length: old!.length + 1 }, () => new Array<number>(next!.length + 1).fill(0));
  for (let a = old!.length - 1; a >= 0; a--) for (let b = next!.length - 1; b >= 0; b--) common[a]![b] = old![a] === next![b] ? common[a + 1]![b + 1]! + 1 : Math.max(common[a + 1]![b]!, common[a]![b + 1]!);
  const fresh = new Set<number>();
  for (let a = 0, b = 0; b < next!.length; ) {
    if (a < old!.length && old![a] === next![b]) {
      a++;
      b++;
    } else if (a < old!.length && common[a + 1]![b]! >= common[a]![b + 1]!) a++;
    else fresh.add(b++);
  }
  return fresh;
}

/** Her adımın kodu kendi modülüdür. `./questions` o adıma kadar yazılmış son soru dosyasıdır. */
export function screenModules(versions: Version[]): Virtual {
  const modules: Virtual = {};
  const screens: string[] = [];
  let questions = '';
  for (const { file, code, whole } of versions) {
    if (whole) continue;
    if (file === 'questions.ts') {
      questions = `sorular-${screens.length}`;
      modules[questions] = { loader: 'ts', code };
      continue;
    }
    if (!questions || !code.includes("from './questions'")) throw new Error('İlk ekran sayfası: QuestionScreen.tsx sorularını `./questions` dosyasından almıyor');
    const name = `ekran-${screens.length + 1}`;
    modules[name] = { loader: 'tsx', code: code.replace(/from '@[\w-]+\/react'/, "from '@ds/react'").replace("'./questions'", `'virtual:${questions}'`) };
    screens.push(name);
  }
  modules.adimlar = {
    loader: 'ts',
    code: [
      ...screens.map((name, at) => `import Screen${at} from 'virtual:${name}';`),
      "import { options, questions } from 'virtual:sorular-0';",
      `export const screens = [null, ${screens.map((_, at) => `Screen${at}`).join(', ')}];`,
      'export const right = options.find(({ value }) => value === questions[0].answer).label;',
    ].join('\n'),
  };
  return modules;
}
