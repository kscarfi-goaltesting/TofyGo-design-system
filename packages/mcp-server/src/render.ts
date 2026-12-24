// Verinin okunur hâli: MCP yanıtları ve llms-full.txt aynı işlevleri kullanır.
import { packages, platformNames, type ComponentInfo, type IconInfo, type MotionInfo, type Platform, type PropInfo, type RecipeInfo, type ScreenInfo, type TokenInfo, type TypeInfo } from './data.ts';

const cell = (text: string) => text.replaceAll('|', '\\|');
export const table = (head: string[], rows: string[][]) => [head, head.map(() => '---'), ...rows.map((row) => row.map(cell))].map((row) => `| ${row.join(' | ')} |`).join('\n');
const list = (items: string[]) => items.map((item) => `- ${item}`).join('\n');
const code = (language: string, text: string) => `\`\`\`${language}\n${text.trim()}\n\`\`\``;
const join = (parts: (string | false | undefined)[]) => parts.filter(Boolean).join('\n\n');
export const forPlatform = (text: string, platform: Platform) => text.replaceAll("'@tofygo/ui'", `'${packages[platform]}'`);

/** Native'deki yolu: `space.2xl` → `t.space['2xl']`. */
export const nativePath = ({ js }: { js: string }) => `t.${js}`.replace(/\.(\d\w*)/g, (_, key: string) => (/^\d+$/.test(key) ? `[${key}]` : `['${key}']`));
export const valueText = ({ value }: Pick<TokenInfo, 'value'>): string => (typeof value === 'string' ? value : new Set(Object.values(value)).size === 1 ? Object.values(value)[0]! : Object.entries(value).map(([mode, text]) => `${mode} ${text}`).join(', '));

/** Her bileşende bulunan prop'lar tek satırda anılır. */
const common = ['testID', 'accessibilityLabel', 'className', 'id', 'ref', 'style'];
const propTable = ({ props }: TypeInfo, platform?: Platform) => {
  const own = props.filter(({ name, only }) => !common.includes(name) && (!platform || !only || only === platform));
  const notes = ({ only, adult }: PropInfo) => [only && !platform && `${platformNames[only]} only.`, adult && 'Adult screens only.'];
  return own.length > 0 && table(['Prop', 'Type', 'Default', 'What it does'], own.map((prop) => [`${prop.name}${prop.required ? ' (required)' : ''}`, `\`${prop.type}\``, prop.default ? `\`${prop.default}\`` : '', [prop.text, ...notes(prop)].filter(Boolean).join(' ')]));
};

export const sections = ['when', 'props', 'rules', 'behavior', 'motion', 'writing', 'accessibility', 'example', 'tokens'] as const;
export type Section = (typeof sections)[number];

const body: Record<Section, (component: ComponentInfo, platform: Platform | undefined, tokens: TokenInfo[]) => string | false> = {
  when: ({ when, whenNot, related }) =>
    join(['## When to use', list(when), '## When not to use', list(whenNot.map(({ text, use }) => (use ? `${text}: use ${use}` : text))), related.length > 0 && `Related: ${related.join(', ')}`]),
  props: ({ parts, types }, platform) => {
    const shared = common.filter((name) => parts[0]?.props.some((prop) => prop.name === name && (!platform || !prop.only || prop.only === platform)));
    return join([
      '## Props',
      ...parts.flatMap((part, index) => [parts.length > 1 && `### ${part.name}`, index > 0 && part.text, propTable(part, platform) || 'No props of its own.']),
      ...types.flatMap((type) => [`### ${type.name}`, type.text, propTable(type, platform)]),
      shared.length > 0 && `Also takes: ${shared.join(', ')}.`,
    ]);
  },
  rules: ({ rules }) => join(['## Rules', list(rules.map((rule) => `Do: ${rule.do} Don't: ${rule.dont} Why: ${rule.why}`))]),
  behavior: ({ behavior }) => join(['## Behavior', list(behavior.map(({ topic, text }) => `${topic}: ${text}`))]),
  motion: ({ motion }) => motion.length > 0 && join(['## Motion', list(motion.map(({ when, what, tokens }) => `${when}: ${what} (${tokens.join(', ')})`))]),
  writing: ({ writing }) => join(['## Writing', list([...writing.rules, ...writing.examples.map(({ audience, good, bad }) => `For the ${audience}, write "${good}" and not "${bad}"`)])]),
  accessibility: ({ accessibility: { keyboard, says, notes = [] } }) => join(['## Accessibility', list([...says.map((text) => `Screen reader says: "${text}"`), ...keyboard.map(({ keys, does }) => `${keys}: ${does}`), ...notes])]),
  example: ({ example, platforms }, platform) => {
    const shown = platforms.filter((each) => !platform || each === platform);
    return join(['## Example', ...shown.flatMap((each) => [shown.length > 1 && `${platformNames[each]}:`, code('tsx', forPlatform(example, each))])]);
  },
  tokens: ({ tokens: used }, _platform, tokens) => used.length > 0 && join(['## Tokens it reads', list(used.map((id) => tokens.find((token) => token.id === id)!).map((token) => `${token.id}: ${valueText(token)}`))]),
};

/** Bileşen tek satırda: ne işe yarar, nerede bulunur. */
export const componentLine = ({ name, text, platforms, audience }: ComponentInfo) =>
  [`${name}: ${text}`, platforms.length === 1 && `${platformNames[platforms[0]!]} only.`, !audience.includes('child') && 'Adult screens only.'].filter(Boolean).join(' ');

/** Bir bileşenin sayfası. Bölüm verilmezse hepsi. */
export function componentPage(component: ComponentInfo, tokens: TokenInfo[], { platform, only = sections }: { platform?: Platform | undefined; only?: readonly Section[] | undefined } = {}): string {
  const { name, text, summary, group, platforms, audience, sizes } = component;
  const facts = [`Group: ${group}`, `Platforms: ${platforms.map((each) => platformNames[each]).join(', ')}`, `Audience: ${audience.join(', ')}`, sizes.length > 0 && `Sizes: ${sizes.join(', ')}`].filter(Boolean).join('. ');
  return join([`# ${name}`, text, summary, `${facts}.`, ...sections.filter((section) => only.includes(section)).map((section) => body[section](component, platform, tokens))]);
}

/** Değerin her moddaki hâli ve iki platformdaki yazımı. */
export const tokenLine = (token: TokenInfo) => {
  const web = token.css ? `CSS var(${token.css})` : token.id.startsWith('breakpoint.') ? `CSS @container (min-width: tg(${token.id}))` : 'not in CSS';
  return `${token.id}: ${valueText(token)}. ${web}, native ${nativePath(token)}${token.text ? `. ${token.text}` : ''}`;
};
export const iconLine = ({ name, exportName, category, child, motion }: IconInfo) =>
  `${exportName} (${category}${child ? '' : ', adult screens only'}${motion ? `, moves: ${motion}` : ''}). Web: import { ${exportName} } from '@tofygo/icons'. Native: import { ${exportName} } from '@tofygo/icons/icons/${name.replace(/(?:^|-)(\w)/g, (_, letter: string) => letter.toUpperCase())}'.`;
export const motionLine = ({ name, duration, loop, sound, alt, use, avoid }: MotionInfo) => `${name}: ${alt} ${duration} ms${loop ? ', loops' : ', plays once'}${sound ? `, sound ${sound}` : ''}. Where: ${use} Not: ${avoid}`;
export const recipePage = ({ id, title, text, files }: RecipeInfo, platform?: Platform) =>
  join([`# ${id}: ${title}`, text, ...Object.entries(files).filter(([file]) => !platform || file.startsWith(platform)).flatMap(([file, source]) => [`${file}:`, code(file.endsWith('.css') ? 'css' : 'tsx', source)])]);
export const screenPage = ({ name, summary, why, components, code: source }: ScreenInfo, platform: Platform = 'web') =>
  join([`# ${name}`, summary, `Uses: ${components.join(', ')}.`, list(why.map(({ topic, text }) => `${topic}: ${text}`)), code('tsx', forPlatform(source, platform))]);
