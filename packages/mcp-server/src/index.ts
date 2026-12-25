import { McpServer } from '@modelcontextprotocol/server';
import type { Finding } from '@ds/lint/check';
import { nearest } from '@ds/lint/nearest';
import { checkCopy } from '@ds/lint/words';
import { z } from 'zod';
import { platformNames, readData, type Data } from './data.ts';
import { componentLine, componentPage, iconLine, motionLine, nativePath, recipePage, screenPage, sections, tokenLine, valueText } from './render.ts';
import { find, type Entry } from './search.ts';

const instructions = ({ name, about }: Data['brand']) => `${name} is ${about}. This server answers from its design system.
Before writing a screen: get_guide("setup"), then list_screens for a similar screen, then get_component for each part.
Never write a raw color, size, duration or shadow; ask find_token. After writing, run check_code and fix every error.
Component details are written in Turkish; names, props, tokens and on-screen copy are English.`;

const platform = z.enum(['web', 'native']).optional().describe('web = @ds/react, native = @ds/react-native. Leave out for both.');
const audience = z.enum(['child', 'parent', 'teacher', 'adult']).default('child').describe('Who reads the screen. Children have the strictest rules.');
const reply = (text: string) => ({ content: [{ type: 'text' as const, text }] });
const fail = (text: string) => ({ ...reply(text), isError: true });
const lines = (items: string[]) => items.map((item) => `- ${item}`).join('\n');
const plural = (count: number, word: string) => `${count} ${word}${count === 1 ? '' : 's'}`;

/** Bilinmeyen ad: yakın adlar önerilir. */
const unknown = (what: string, asked: string, names: string[], next: string) => {
  const close = nearest(asked, names);
  return fail(`There is no ${what} named "${asked}".${close.length ? ` Closest: ${close.join(', ')}.` : ''} ${next}`);
};
const same = (a: string, b: string) => a.toLowerCase().replace(/[^a-z\d]/g, '') === b.toLowerCase().replace(/[^a-z\d]/g, '');

/** Aramanın baktığı her şey, tek liste. */
const everything = ({ brand, components, hooks, tokens, icons, motions, recipes, guides, screens }: Data): Entry<string>[] => [
  ...components.map((component) => ({ item: `Component ${componentLine(component)}`, name: component.name, words: `${component.words} ${component.text} ${component.summary}`, text: component.when.join(' '), first: true })),
  ...hooks.map(({ name, text, signature }) => ({ item: `Hook ${signature}: ${text}`, name, words: text })),
  ...screens.map(({ name, summary }) => ({ item: `Screen ${name}: ${summary} (get_screen)`, name, words: `screen example page ${summary}` })),
  ...guides.map(({ topic, title, words, body }) => ({ item: `Guide ${topic}: ${title} (get_guide)`, name: topic, words: `${title} ${words}`, text: body })),
  ...recipes.map(({ id, title, text, words }) => ({ item: `Motion recipe ${id}: ${title}. ${text} (get_motion)`, name: id, words: `animation motion ${title} ${words}`, text })),
  ...motions.map(({ name, alt, use }) => ({ item: `Character motion ${name}: ${alt} (get_motion)`, name, words: `character mascot ${brand.character ?? ''} animation ${alt}`, text: use })),
  ...tokens.filter(({ layer }) => layer === 'semantic').map((token) => ({ item: `Token ${tokenLine(token)}`, name: token.id, words: token.text ?? '' })),
  ...icons.map((icon) => ({ item: `Icon ${icon.exportName} (find_icon)`, name: icon.name, words: icon.words })),
];

const report = (findings: Finding[]) => {
  if (findings.length === 0) return 'No problems found. The rules cannot see everything: also look at the screen in light, dark, 390 px and 1280 px.';
  const errors = findings.filter(({ severity }) => severity === 'error').length;
  return `${plural(errors, 'error')}, ${plural(findings.length - errors, 'warning')}\n${findings.map(({ line, column, severity, rule, message }) => `${line}:${column} ${severity} ${rule}: ${message}`).join('\n')}`;
};

/** Sunucuyu kurar. Veri verilmezse paketin içindeki dosya okunur. */
export function createServer(data: Data = readData()): McpServer {
  const server = new McpServer({ name: data.brand.id, version: data.version }, { instructions: instructions(data.brand) });
  const { brand, components, tokens, icons, motions, recipes, guides, screens } = data;
  const all = everything(data);
  const annotations = { readOnlyHint: true, openWorldHint: false };

  server.registerTool(
    'search',
    {
      description: 'Search the whole design system: components, hooks, tokens, icons, motions, guides and example screens. Start here when you do not know the name. English and Turkish both work.',
      inputSchema: z.object({ query: z.string().describe('What you need, for example "play a word" or "card corner".'), limit: z.number().int().min(1).max(30).default(10) }),
      annotations,
    },
    ({ query, limit }) => {
      const found = find(all, query, limit);
      return found.length ? reply(lines(found)) : fail(`Nothing found for "${query}". Try one simpler word, or call list_components.`);
    },
  );

  const groups = [...new Set(components.map(({ group }) => group))];
  server.registerTool(
    'list_components',
    {
      description: 'List the components with one sentence each, by group. Filter by group, platform or audience.',
      inputSchema: z.object({ group: z.string().optional().describe(`One of: ${groups.join(', ')}.`), platform, audience: z.enum(['child', 'adult']).optional() }),
      annotations,
    },
    ({ group, platform: on, audience: reader }) => {
      const asked = group && groups.find((name) => same(name, group));
      if (group && !asked) return unknown('group', group, groups, `Groups: ${groups.join(', ')}.`);
      const shown = components.filter((component) => (!asked || component.group === asked) && (!on || component.platforms.includes(on)) && (!reader || component.audience.includes(reader)));
      return reply(groups.flatMap((name) => {
        const members = shown.filter((component) => component.group === name);
        return members.length ? [`## ${name}\n${lines(members.map(componentLine))}`] : [];
      }).join('\n\n'));
    },
  );

  server.registerTool(
    'get_component',
    {
      description: 'Everything about one component: when to use it and when not, props for both platforms, rules, behavior, accessibility, example copy, a working example and its tokens. Ask for some sections to keep the answer short.',
      inputSchema: z.object({ name: z.string().describe('For example "Button" or "answer-group".'), platform, sections: z.array(z.enum(sections)).optional().describe('Leave out for all sections.') }),
      annotations,
    },
    ({ name, platform: on, sections: only }) => {
      const component = components.find((each) => same(each.name, name)) ?? components.find(({ parts }) => parts.some((part) => same(part.name, name)));
      if (!component) {
        // "Modal" gibi başka sistemlerin adları: yakın yazılan değil, aynı işi yapan önerilir.
        const alike = find(components.map((each) => ({ item: each, name: each.name, words: each.words })), name, 3);
        return unknown('component', name, components.map((each) => each.name), alike.length ? `Does the same job: ${alike.map(componentLine).join(' ')}` : 'Use search to find one by what it does.');
      }
      if (on && !component.platforms.includes(on)) return fail(`${component.name} does not exist in ${platformNames[on]}. It is ${component.platforms.map((each) => platformNames[each]).join(' and ')} only. ${component.whenNot.map(({ use }) => use).filter(Boolean).length ? `Look at: ${component.related.join(', ')}.` : ''}`);
      return reply(componentPage(component, tokens, { platform: on, only }));
    },
  );

  server.registerTool(
    'find_token',
    {
      description: 'Find a design token by name, by purpose or by raw value (for example "#1F6FEB" or "16px"). Returns the CSS variable, the React Native path and the value in every mode. Component tokens are included only when you name the component or the token.',
      inputSchema: z.object({ query: z.string(), limit: z.number().int().min(1).max(40).default(8) }),
      annotations,
    },
    ({ query, limit }) => {
      const asked = query.trim();
      if (/shadow|elevation|gradient|blur/i.test(asked)) return fail(`${brand.name} has no shadow, gradient or blur. Tell height with surface color:\n${lines(tokens.filter(({ id }) => ['surface.default', 'surface.raised', 'surface.overlay'].includes(id)).map(tokenLine))}`);
      const exact = tokens.filter((token) => [token.id, token.css, token.js, `var(${token.css})`, nativePath(token)].includes(asked));
      if (exact.length) return reply(lines(exact.map(tokenLine)));
      const raw = asked.toLowerCase().replace(/^(-?[\d.]+)(px|ms)$/, '$1 $2');
      if (/^#[\da-f]{3,8}$|^-?[\d.]+ (?:px|ms)$/.test(raw)) {
        const equal = tokens.filter((token) => token.layer === 'semantic' && valueText(token).split(/[, ]*(?:light|dark|light-high|dark-high|child|adult) |, /).some((value) => value === raw || value.startsWith(`${raw} `)));
        return equal.length ? reply(lines(equal.slice(0, limit).map(tokenLine))) : fail(`No token has the value ${asked}. Do not write it raw: search by purpose, for example "card background" or "gap between fields".`);
      }
      if (/^(--ds-|t\.|var\()/.test(asked)) return unknown('token', asked, tokens.flatMap(({ css, js }) => (asked.startsWith('t.') ? [`t.${js}`] : css ? [css] : [])), 'Or search by purpose, for example "card background".');
      const family = tokens.filter((token) => token.id.startsWith(`${asked}.`) || token.css?.startsWith(`${asked}-`));
      const named = components.some((component) => same(component.name, asked.split(/[ .]/)[0]!));
      const entries = tokens.filter(({ layer }) => named || layer === 'semantic').map((token) => ({ item: token, name: token.id, words: `${token.words ?? ''} ${token.text ?? ''}` }));
      const found = family.length ? family.slice(0, limit) : find(entries, asked, limit);
      const misspelled = /^[\w-]+\.[\w.-]+$/.test(asked) && family.length === 0;
      if (found.length === 0 || misspelled) return unknown('token', asked, tokens.map(({ id }) => id), 'Or search by purpose, for example "card background" or "gap".');
      return reply(`${lines(found.map(tokenLine))}${family.length > limit ? `\n${family.length - limit} more in "${asked}". Raise limit to see them.` : ''}`);
    },
  );

  server.registerTool(
    'find_icon',
    {
      description: 'Find an icon by name or meaning. Returns the import line for web and React Native, its category, whether children may see it, and its motion.',
      inputSchema: z.object({ query: z.string().describe('For example "listen", "home" or "trash".'), limit: z.number().int().min(1).max(30).default(6) }),
      annotations,
    },
    ({ query, limit }) => {
      const found = find(icons.map((icon) => ({ item: icon, name: icon.name, words: icon.words })), query.replace(/icon$/i, ''), limit);
      return found.length ? reply(`${lines(found.map(iconLine))}\nUse: <Icon icon={${found[0]!.exportName}} />`) : unknown('icon', query, icons.map(({ name }) => name), 'Do not draw one and do not use emoji; choose another icon or only text.');
    },
  );

  server.registerTool(
    'get_motion',
    {
      description: `${brand.character ? 'Character motions (played by CharacterStage) and motion' : 'Motion'} recipes with working code. Without a name it lists everything.`,
      inputSchema: z.object({ name: z.string().optional().describe('A character motion such as "hello", or a recipe id from the list.'), platform }),
      annotations,
    },
    ({ name, platform: on }) => {
      if (!name) return reply(`${motions.length ? `## Motions of ${brand.character}: <CharacterStage motion="${motions[0]!.name}" />\n${lines(motions.map(motionLine))}\n\n` : ''}## Recipes\n${lines(recipes.map(({ id, title, text }) => `${id}: ${title}. ${text}`))}`);
      const motion = motions.find((each) => same(each.name, name));
      if (motion) return reply(`${motionLine(motion)}\n\nShow it with <CharacterStage motion="${motion.name}" />. One character and one motion on a screen at a time.`);
      const recipe = recipes.find((each) => same(each.id, name) || same(each.title, name)) ?? find(recipes.map((each) => ({ item: each, name: each.id, words: `${each.title} ${each.words}` })), name, 1)[0];
      return recipe ? reply(recipePage(recipe, on)) : unknown('motion', name, [...motions.map((each) => each.name), ...recipes.map(({ id }) => id)], 'Call get_motion without a name to see all.');
    },
  );

  server.registerTool(
    'get_guide',
    {
      description: `The rules of ${brand.name} by topic. Topics: ${guides.map(({ topic }) => topic).join(', ')}.`,
      inputSchema: z.object({ topic: z.string().optional().describe('Leave out to see the topics.') }),
      annotations,
    },
    ({ topic }) => {
      if (!topic) return reply(lines(guides.map((guide) => `${guide.topic}: ${guide.title}`)));
      const guide = guides.find((each) => same(each.topic, topic)) ?? find(guides.map((each) => ({ item: each, name: each.topic, words: `${each.title} ${each.words}` })), topic, 1)[0];
      return guide ? reply(guide.body) : unknown('guide', topic, guides.map((each) => each.topic), `Topics: ${guides.map((each) => each.topic).join(', ')}.`);
    },
  );

  server.registerTool(
    'list_screens',
    { description: 'List the example screens: complete, working screens built only from these components. Copy the closest one before writing your own.', inputSchema: z.object({}), annotations },
    () => reply(screens.length ? lines(screens.map(({ name, summary, components: used }) => `${name}: ${summary} Uses ${used.join(', ')}.`)) : 'There are no example screens yet. Use the example in get_component.'),
  );

  server.registerTool(
    'get_screen',
    { description: 'The full code of one example screen and the reasons behind it.', inputSchema: z.object({ name: z.string().describe('A name from list_screens.'), platform }), annotations },
    ({ name, platform: on }) => {
      const screen = screens.find((each) => same(each.name, name));
      return screen ? reply(screenPage(screen, on)) : unknown('screen', name, screens.map((each) => each.name), 'Call list_screens to see all.');
    },
  );

  server.registerTool(
    'check_code',
    {
      description: 'Check TSX, TS, JS or CSS against the rules of the system: raw values, unknown tokens, shadows and gradients, motion, forbidden copy, deep imports, two primary buttons, bare HTML. Each finding says how to fix it. Run it on every file you write.',
      inputSchema: z.object({ code: z.string(), filename: z.string().default('Screen.tsx').describe('The extension chooses the rules: .tsx or .css.'), audience }),
      annotations,
    },
    async ({ code, filename, audience: reader }) => {
      // ESLint ve Stylelint yalnızca burada gerekir: açılışı yavaşlatmasınlar.
      const { checkCode } = await import('@ds/lint/check');
      return reply(report(await checkCode(code, { filename, audience: reader })));
    },
  );

  server.registerTool(
    'check_copy',
    {
      description: 'Check on-screen text against the writing rules: words children never read, spelling of the name, long dash, exclamation marks, emoji and sentence length.',
      inputSchema: z.object({ text: z.string(), audience }),
      annotations,
    },
    ({ text, audience: reader }) => {
      const found = checkCopy(text, { audience: reader });
      return reply(found.length ? lines(found.map(({ message }) => message)) : `Good for a ${reader} screen.`);
    },
  );

  return server;
}
