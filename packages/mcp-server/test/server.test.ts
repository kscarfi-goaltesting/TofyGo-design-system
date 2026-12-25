// Sunucu, gerçek istemciyle ve stdio üzerinden denenir: araçların göreceği cevap neyse o.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { after, before, test } from 'node:test';
import { Client } from '@modelcontextprotocol/client';
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio';

const client = new Client({ name: 'test', version: '1.0.0' });
let opening = 0;
/** Değerler markanındır: sunucunun okuduğu listeden alınır, teste yazılmaz. */
const { tokens } = JSON.parse(readFileSync(new URL('../generated/data.json', import.meta.url), 'utf8')) as { tokens: { id: string; value: Record<string, string> }[] };
const valueOf = (id: string, mode = 'light'): string => tokens.find((token) => token.id === id)!.value[mode]!;
before(async () => {
  const start = performance.now();
  await client.connect(new StdioClientTransport({ command: process.execPath, args: [process.env.SERVER ?? new URL('../src/server.ts', import.meta.url).pathname] }));
  opening = performance.now() - start;
});
after(() => client.close());

async function call(name: string, args: Record<string, unknown> = {}): Promise<{ text: string; failed: boolean }> {
  const { content, isError } = await client.callTool({ name, arguments: args });
  const [first] = content;
  assert.equal(first?.type, 'text');
  return { text: first!.type === 'text' ? first.text : '', failed: isError === true };
}
const says = async (name: string, args: Record<string, unknown>, ...parts: (string | RegExp)[]) => {
  const { text, failed } = await call(name, args);
  assert.equal(failed, false, text);
  for (const part of parts) assert.ok(typeof part === 'string' ? text.includes(part) : part.test(text), `${name} içinde ${part} yok:\n${text.slice(0, 600)}`);
  return text;
};
const refuses = async (name: string, args: Record<string, unknown>, part: string) => {
  const { text, failed } = await call(name, args);
  assert.ok(failed && text.includes(part), text);
};

test('bir saniyeden önce açılır, araçlarını ve nasıl kullanılacağını söyler', async () => {
  assert.ok(opening < 1000, `${Math.round(opening)} ms`);
  const { tools } = await client.listTools();
  assert.deepEqual(tools.map(({ name }) => name).sort(), ['check_code', 'check_copy', 'find_icon', 'find_token', 'get_component', 'get_guide', 'get_motion', 'get_screen', 'list_components', 'list_screens', 'search']);
  assert.match(client.getInstructions() ?? '', /check_code/);
});

test('search ne istendiğini İngilizce ve Türkçe bulur', async () => {
  assert.match((await says('search', { query: 'play a word' })).split('\n')[0]!, /AudioButton/);
  // Türkçe adıyla sorulan bileşen ilk sıradadır; token'lar ve ikonlar onu listeden itmez.
  for (const [query, name] of [['şık', 'AnswerOption'], ['takvim', 'Calendar'], ['sekme', 'Tabs'], ['düğme', 'Button'], ['tarih seçici', 'DatePicker'], ['Icon', 'Icon']] as const)
    assert.match((await says('search', { query })).split('\n')[0]!, new RegExp(`Component ${name}:`), query);
  assert.match((await says('search', { query: 'card corner radius' })).split('\n').slice(0, 3).join(), /radius\.card/);
  assert.match(await says('search', { query: 'bottom sheet' }), /Component Sheet/);
  await refuses('search', { query: 'qqzzxx' }, 'Nothing found');
});

test('list_components süzer', async () => {
  await says('list_components', {}, '## Actions', 'Button:', 'SkipLink');
  assert.doesNotMatch(await says('list_components', { platform: 'native' }), /SkipLink/);
  assert.doesNotMatch(await says('list_components', { audience: 'child' }), /Table:/);
  await refuses('list_components', { group: 'Form' }, 'Forms');
});

test('get_component her bölümü verir, istenirse yalnızca bazılarını', async () => {
  await says('get_component', { name: 'Button' }, '## When to use', '## Props', '## Rules', '## Behavior', '## Accessibility', '## Writing', "'@ds/react'", "'@ds/react-native'", '## Tokens it reads');
  const props = await says('get_component', { name: 'answer-group', platform: 'native', sections: ['props'] }, '# AnswerGroup', '| flow');
  assert.doesNotMatch(props, /## Rules|className/);
  await refuses('get_component', { name: 'Buton' }, 'Button');
  await refuses('get_component', { name: 'Modal' }, 'Dialog');
  await refuses('get_component', { name: 'SkipLink', platform: 'native' }, 'React only');
});

test('find_token ada, amaca ve ham değere göre bulur', async () => {
  await says('find_token', { query: 'space.md' }, '24 px', 'var(--ds-space-md)', 't.space.md');
  await says('find_token', { query: '--ds-surface-canvas' }, `light ${valueOf('surface.canvas')}`, `dark ${valueOf('surface.canvas', 'dark')}`, 'light-high', 'dark-high');
  await says('find_token', { query: 'page background' }, 'surface.canvas');
  await says('find_token', { query: valueOf('fill.primary.default').toUpperCase() }, 'fill.primary.default');
  await says('find_token', { query: '24px' }, 'space.md', 'radius.card');
  await says('find_token', { query: 'error text' }, 'not-yet');
  await refuses('find_token', { query: '#123456' }, 'No token has the value');
  await refuses('find_token', { query: 'surface.defalt' }, 'surface.default');
  await refuses('find_token', { query: '--ds-surface-canvass' }, '--ds-surface-canvas');
  await refuses('find_token', { query: 'card shadow' }, 'surface color');
});

test('find_icon ve get_motion', async () => {
  await says('find_icon', { query: 'listen' }, 'ListenIcon', "'@ds/icons/icons/Listen'");
  await says('find_icon', { query: 'çöp' }, 'Icon');
  await refuses('find_icon', { query: 'qqzzxx' }, 'Do not draw one');
  await says('get_motion', {}, 'hello', 'basis');
  await says('get_motion', { name: 'not-yet' }, 'motion="not-yet"', '1500 ms');
  assert.doesNotMatch(await says('get_motion', { name: 'basis', platform: 'web' }, 'web.css'), /native\.tsx/);
  await says('get_motion', { name: 'flip a card' }, '# kart');
});

test('get_guide ve örnek ekranlar', async () => {
  const topics = [...(await says('get_guide', {})).matchAll(/^- ([\w-]+):/gm)].map(([, topic]) => topic!);
  for (const topic of ['brand', 'color', 'type', 'spacing', 'motion', 'sound', 'writing', 'accessibility', 'child-safety', 'character', 'setup']) assert.ok(topics.includes(topic), topic);
  for (const topic of topics) assert.doesNotMatch(await says('get_guide', { topic }, '## '), /tg:begin/);
  await says('get_guide', { topic: 'dark mode' }, '## Color');
  const [name] = /(?<=^- )\w+/.exec(await says('list_screens', {})) ?? [];
  if (name) await says('get_screen', { name }, '```tsx', "'@ds/react'");
  await refuses('get_screen', { name: 'Nowhere' }, 'list_screens');
});

test('check_code bozuk ekranı yakalar, temiz ekranı geçirir', async () => {
  const broken = `import { Button } from '@ds/react/src/Button/Button.tsx';
export const Screen = () => (
  <div style={{ color: '#ff0000', padding: 13, boxShadow: '0 2px 4px #000', background: 'var(--ds-surface-canvass)' }}>
    <p>Wrong! Hurry up!</p>
    <Button>Yes</Button>
    <Button>No</Button>
  </div>
);`;
  await says('check_code', { code: broken }, 'no-raw-value', 'known-token', 'surface-canvas', 'no-forbidden-style', 'no-forbidden-copy', 'no-deep-import', 'one-primary-button');
  await says('check_code', { code: '.a { box-shadow: 0 1px 2px #000; transition: width 200ms; }', filename: 'a.css' }, 'no-raw-value', 'no-forbidden-style', 'motion-properties');
  const { text } = await call('get_component', { name: 'Button', platform: 'web', sections: ['example'] });
  await says('check_code', { code: /```tsx\n([\s\S]*?)```/.exec(text)![1] }, 'No problems found');
});

test('check_copy kitleye göre okur', async () => {
  await says('check_copy', { text: 'Not yet. Listen once more.' }, 'Good for a child screen');
  await says('check_copy', { text: 'You lost! Hurry!' }, 'Children never read', 'exclamation');
  const long = 'This week she listened to three short stories and matched six new words.';
  await says('check_copy', { text: long }, 'the limit for child');
  await says('check_copy', { text: long, audience: 'parent' }, 'Good for a parent screen');
});
