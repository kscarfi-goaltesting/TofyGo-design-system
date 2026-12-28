import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { ESLint } from 'eslint';
import lint, { recommended, system } from '../src/index.js';
import { language } from '../src/brand.js';
import { checkCode } from '../src/check.js';
import { open } from '../src/rules/no-deep-import.js';
import { tokens } from '../src/tokens.js';
import { isRed } from '../src/values.js';

const react = "import { useState } from 'react';\n";

/** Her kural: yakalaması gerekenler ve bırakması gerekenler. @type {Record<string, { fails: string[], passes: string[] }>} */
const cases = {
  'no-raw-value': {
    fails: [
      `<div style={{ color: '#1F6FEB' }} />`,
      `<div style={{ color: 'red' }} />`,
      `<div style={{ padding: 12 }} />`,
      `<div style={{ width: wide ? 320 : '100%' }} />`,
      `<div style={{ fontFamily: 'Arial' }} />`,
      `<div style={{ zIndex: 999 }} />`,
      `const styles = StyleSheet.create({ box: { marginTop: 24 } });`,
      `const useStyles = createStyles((t) => ({ box: { backgroundColor: 'rgba(0, 0, 0, 0.5)' } }));`,
      `const box: ViewStyle = { height: 48 };`,
      `const purple = '#1F6FEB';`,
      `<Path fill="#fff" />`,
      `withTiming(1, { duration: 200 });`,
      `withTiming(1, { easing: Easing.bezier(0.2, 0, 0, 1) });`,
      // Nedeni yazılmamış kaçış sayılmaz.
      `<div style={{ padding: 12 }} /> // token-dışı:`,
    ],
    passes: [
      `<div style={{ padding: 'var(--ds-space-md)', width: '100%', flexGrow: 1, opacity: 0.5 }} />`,
      `<View style={{ padding: t.space.md, backgroundColor: t.surface.default }} />`,
      `const styles = StyleSheet.create({ box: { marginTop: 0, borderWidth: 1 } });`,
      `const rows = [{ value: 12, label: 'Twelve' }];`,
      `<use href="#fade" />`,
      `// token-dışı: haritanın çizim ölçüsü\n<div style={{ width: 320 }} />`,
    ],
  },
  'known-token': {
    fails: [`<div style={{ gap: 'var(--ds-space-medium)' }} />`, `<div style={{ color: 'var(--ds-ref-purple-500)' }} />`],
    passes: [`<div style={{ gap: 'var(--ds-space-md)' }} />`, '<div style={{ font: `var(--ds-type-control-${size})` }} />'],
  },
  'no-forbidden-style': {
    fails: [
      `<div style={{ boxShadow: '0 1px 2px black' }} />`,
      `const styles = StyleSheet.create({ card: { elevation: 4 } });`,
      `const styles = StyleSheet.create({ card: { shadowOpacity: 0.2 } });`,
      `<div style={{ background: 'linear-gradient(red, blue)' }} />`,
      `<div style={{ backdropFilter: 'blur(8px)' }} />`,
      `<div style={{ WebkitTextStroke: '1px black' }} />`,
      `import { LinearGradient } from 'expo-linear-gradient';`,
      `<div className="card shadow-lg" />`,
      // Uygulamada nedeni yazılsa da geçmez.
      `<div style={{ boxShadow: '0 1px 2px black' }} /> // token-dışı: güzel duruyor`,
    ],
    passes: [`<div style={{ boxShadow: 'none', backgroundColor: 'var(--ds-surface-raised)' }} />`, `<div className="card" />`, `const query = { filter: 'done' };`],
  },
  'motion-properties': {
    fails: [
      `import { Animated } from 'react-native';`,
      `Animated.timing(value, { toValue: 1, useNativeDriver: false }).start();`,
      `<div style={{ transition: 'height var(--ds-motion-open)' }} />`,
      `<div style={{ transition: 'all var(--ds-motion-open)' }} />`,
      `box.animate([{ height: 0 }, { height: 'auto' }], options);`,
      `const style = useAnimatedStyle(() => ({ width: progress.value }));`,
      `setInterval(() => move(), 16);`,
      `const step = () => { box.style.left = x; requestAnimationFrame(step); };`,
    ],
    passes: [
      `import Animated from 'react-native-reanimated';`,
      `<div style={{ transition: 'transform var(--ds-motion-open), opacity var(--ds-motion-fade)' }} />`,
      `const style = useAnimatedStyle(() => ({ transform: [{ translateX: x.value }], opacity: 1 }));`,
      `requestAnimationFrame(() => box.focus());`,
    ],
  },
  'no-forbidden-copy': {
    fails: [
      `<Text>Wrong answer</Text>`,
      `<Dialog title="Are you sure?" />`,
      `<Text>Listen — then choose.</Text>`,
      `<Text>Great! You did it!</Text>`,
      `<Button>⭐ Start</Button>`,
      `<Text>Listen to the story and then choose the right picture.</Text>`,
      `const options = [{ value: 'a', label: 'Hurry up' }];`,
      `<IconButton aria-label="Oops" />`,
    ],
    passes: [
      `<Text>Not yet. Listen once more.</Text>`,
      `<Text>{count} words to go</Text>`,
      `<AppProvider audience="adult"><Text>Your child finished three listening tasks this week.</Text></AppProvider>`,
      `const error = new Error('wrong key');`,
    ],
  },
  'no-deep-import': {
    fails: [`import { Button } from '@ds/react/src/Button/Button.tsx';`, `import { x } from '../../node_modules/@ds/react/dist/index.js';`, `import { Button } from '@ds/ui';`, `export * from '@ds/core';`],
    passes: [`import { Button } from '@ds/react';`, `import '@ds/react/styles.css';`, `import { ListenIcon } from '@ds/icons/icons/Listen';`],
  },
  'danger-button': {
    fails: [
      `<Button variant="danger" icon={TrashIcon}>Delete</Button>`,
      `<Button variant="danger">Delete class 4B</Button>`,
      `<Stack><Button variant="danger" icon={TrashIcon}>Delete class 4B</Button><Button variant="danger" icon={TrashIcon}>Delete class 5A</Button></Stack>`,
      `<Stack>{canDelete && <Button variant="danger" icon={TrashIcon}>Delete class 4B</Button>}{canReset && <Button variant="danger" icon={TrashIcon}>Reset the scores</Button>}</Stack>`,
      `<Stack>{classes.map((one) => <Button key={one.id} variant="danger" icon={TrashIcon}>Delete {one.name}</Button>)}</Stack>`,
      `<Button variant="danger" icon={TrashIcon}>{'Delete'}</Button>`,
      `<Button variant="danger" icon={TrashIcon}>{busy ? 'Deleting class 4B' : 'Delete'}</Button>`,
      `<IconButton variant="danger" icon={TrashIcon} label="Delete class 5A" />`,
      `<Link href="/account" tone="danger">Delete</Link>`,
      `<AlertDialog title="Delete class 4B?" confirmLabel="Yes" />`,
    ],
    passes: [
      `<Button variant="danger" icon={TrashIcon}>Delete class 4B</Button>`,
      `<Button variant="danger" icon={TrashIcon}>{messages.remove(name)}</Button>`,
      `<Button variant="danger" icon={TrashIcon}>Delete {name}</Button>`,
      `<Stack>{step === 1 ? <Button variant="danger" icon={TrashIcon}>Delete class 4B</Button> : <Button variant="danger" icon={TrashIcon}>Delete class 5A</Button>}</Stack>`,
      `<Stack>{sure && <Button variant="danger" icon={TrashIcon}>Delete class 4B</Button>}{!sure && <Button variant="danger" icon={TrashIcon}>Delete class 5A</Button>}</Stack>`,
      `<Stack>{step === 1 && <Button variant="danger" icon={TrashIcon}>Delete class 4B</Button>}{step === 2 && <Button variant="danger" icon={TrashIcon}>Delete class 5A</Button>}</Stack>`,
      `<Stack>{classes.map((one) => <Link key={one.id} href={one.url} tone="danger">Delete {one.name}</Link>)}</Stack>`,
      `<AlertDialog title="Delete class 4B?" confirmLabel="Delete class 4B" />`,
      `<Stack><Button variant="danger" icon={TrashIcon}>Delete the account</Button><Dialog title="Delete the account"><Button variant="danger" icon={TrashIcon}>Delete the account</Button></Dialog></Stack>`,
    ],
  },
  'one-emblem': {
    fails: [
      `<Stack>{cards.map((one) => <Surface key={one.id} emblem="top-right" tone="play" />)}</Stack>`,
      `<Card><Surface emblem="bottom-right" /></Card>`,
      `<SafeAreaScreen emblem="top-right"><Surface emblem="bottom-right" /></SafeAreaScreen>`,
      `<SafeAreaScreen emblem={wide ? 'bottom-left' : undefined}><Surface emblem="bottom-right" /></SafeAreaScreen>`,
    ],
    passes: [`<SafeAreaScreen emblem="bottom-right" />`, `<SafeAreaScreen emblem="bottom-right"><Surface tone="calm" /></SafeAreaScreen>`, `<Stack><Surface emblem={undefined} /><Surface emblem="top-right" /></Stack>`],
  },
  'one-primary-button': {
    fails: [`<Stack><Button>Start</Button><Button>Listen</Button></Stack>`, `<><Button variant="primary">Start</Button><FeedbackBar status="correct" /></>`],
    passes: [
      `<Stack><Button>Start</Button><Button variant="secondary">Listen</Button></Stack>`,
      `<Stack>{done ? <Button>Next</Button> : <Button>Check</Button>}</Stack>`,
      `<Stack><Button>Start</Button><Dialog title="Leave?"><Button>Leave</Button></Dialog></Stack>`,
    ],
  },
  'prefer-component': {
    fails: [`<button type="button">Start</button>`, `<input type="checkbox" />`, `<select />`, `<dialog />`, `import { Pressable, Text } from 'react-native';`, `import { Play } from 'lucide-react';`],
    passes: [`<div><Button>Start</Button></div>`, `<input type="hidden" />`, `import { View } from 'react-native';`],
  },
};

for (const [rule, { fails, passes }] of Object.entries(cases)) {
  test(rule, async () => {
    for (const code of fails) {
      const found = (await checkCode(react + code)).filter((finding) => finding.rule === rule);
      assert.ok(found.length > 0, `yakalanmadı: ${code}`);
      // Mesaj ne yapılacağını da söyler.
      for (const { message } of found) assert.match(message, /\b(Use|Write|Say|Name|Keep|Import|Replace|Split|Closest|Show|Reveal|Move|Fade|Do not|at most)\b/, message);
    }
    for (const code of passes) assert.deepEqual((await checkCode(react + code)).filter((finding) => finding.rule === rule), [], code);
  });
}

test('markanın kendi sözleri dil dosyasından okunur', async () => {
  const rules = async (/** @type {string} */ code) => (await checkCode(react + code)).map(({ rule }) => rule);
  for (const { word, route } of language.code ?? []) {
    const name = word[0]?.toUpperCase() + word.slice(1).toLowerCase();
    assert.deepEqual(await rules(`const ${name}Screen = () => null;`), ['no-forbidden-copy']);
    assert.deepEqual(await rules(`router.push('/${word.toLowerCase()}${route}');`), ['no-forbidden-copy']);
  }
  for (const word of Object.keys(language.child ?? {})) assert.deepEqual(await rules(`<Text>${word} practice</Text>`), ['no-forbidden-copy'], word);
  // Adın kendisi her ekranda yazılabilir.
  assert.deepEqual(await rules(`<Text>Welcome to ${language.name}!</Text>`), []);
});

test('her kuralın örneği var ve hazır ayarlar kuralları açar', () => {
  const names = Object.keys(lint.rules);
  assert.deepEqual(Object.keys(cases).sort(), names.sort());
  assert.deepEqual(Object.keys(recommended[0].rules ?? {}).sort(), names.map((name) => `ds/${name}`));
  // Bu depo bileşenin kendisini yazar: çıplak öğe burada beklenir.
  assert.deepEqual(Object.keys(system[0].rules ?? {}).sort(), names.filter((name) => name !== 'prefer-component').map((name) => `ds/${name}`));
});

test('uygulamanın kendi ESLint ayarında çalışır', async () => {
  const eslint = new ESLint({ overrideConfigFile: true, overrideConfig: [...lint.configs.recommended, { rules: { 'ds/no-forbidden-copy': ['error', { audience: 'parent' }] } }] });
  const [bad] = await eslint.lintText(`<Text style={{ color: '#fff' }}>Your child listened to the whole story twice this week.</Text>`, { filePath: 'Report.tsx' });
  assert.deepEqual(bad.messages.map((message) => message.ruleId), ['ds/no-raw-value']);
});

test('token adı ve değeri önerir', async () => {
  // Renk markanın kendi değeridir: listeden okunur, teste yazılmaz.
  const brandColor = tokens.find(({ id }) => id === 'fill.primary.default').value.light;
  const [color] = await checkCode(`<div style={{ backgroundColor: '${brandColor}' }} />`);
  assert.match(color.message, /fill\.primary\.default: var\(--ds-fill-primary-default\) on web, t\.fill\.primary\.default in React Native/);
  const [unknown] = await checkCode(`<div style={{ color: 'var(--ds-text-defualt)' }} />`);
  assert.match(unknown.message, /--ds-text-default/);
});

test('kırmızı ayrıca söylenir ve danger rolüne götürür', async () => {
  for (const [code, token] of [
    [`<div style={{ color: '#d32f2f' }} />`, 'text.danger'],
    [`<div style={{ backgroundColor: 'crimson' }} />`, 'fill.danger.default'],
    [`<div style={{ borderColor: 'rgb(198, 40, 56)' }} />`, 'border.danger'],
    [`<div style={{ backgroundColor: 'hsl(355 70% 45%)' }} />`, 'fill.danger.default'],
  ]) {
    const [found] = await checkCode(react + code);
    assert.match(found.message, /only adults see it/, code);
    assert.ok(found.message.includes(`Use ${token}:`), `${code} → ${found.message}`);
  }
  // Turuncu, pembe, mor ve soluk mercan kırmızı değildir.
  for (const color of ['#8250df', '#ffdd55', '#ff9d3b', '#e8a0c8', '#2e7a44', '#fde3e1']) assert.equal(isRed(color), false, color);
  for (const color of ['#c00', '#c4202f', '#f44336', 'rgb(200 0 0)', 'red']) assert.equal(isRed(color), true, color);
});

test('açık yollar paketlerin exports alanıyla aynıdır', () => {
  for (const [name, paths] of Object.entries(open)) {
    const { exports = {} } = JSON.parse(readFileSync(new URL(`../../${name}/package.json`, import.meta.url), 'utf8'));
    const real = Object.keys(exports).map((path) => path.slice(2)).filter((path) => path && path !== 'package.json');
    assert.deepEqual([...paths].sort(), real.sort(), name);
  }
});
