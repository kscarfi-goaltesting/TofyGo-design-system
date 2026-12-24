import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { ESLint } from 'eslint';
import lint, { recommended, system } from '../src/index.js';
import { checkCode } from '../src/check.js';
import { open } from '../src/rules/no-deep-import.js';

const react = "import { useState } from 'react';\n";

/** Her kural: yakalaması gerekenler ve bırakması gerekenler. @type {Record<string, { fails: string[], passes: string[] }>} */
const cases = {
  'no-raw-value': {
    fails: [
      `<div style={{ color: '#8350DA' }} />`,
      `<div style={{ color: 'red' }} />`,
      `<div style={{ padding: 12 }} />`,
      `<div style={{ width: wide ? 320 : '100%' }} />`,
      `<div style={{ fontFamily: 'Arial' }} />`,
      `<div style={{ zIndex: 999 }} />`,
      `const styles = StyleSheet.create({ box: { marginTop: 24 } });`,
      `const useStyles = createStyles((t) => ({ box: { backgroundColor: 'rgba(0, 0, 0, 0.5)' } }));`,
      `const box: ViewStyle = { height: 48 };`,
      `const purple = '#8350DA';`,
      `<Path fill="#fff" />`,
      `withTiming(1, { duration: 200 });`,
      `withTiming(1, { easing: Easing.bezier(0.2, 0, 0, 1) });`,
      // Nedeni yazılmamış kaçış sayılmaz.
      `<div style={{ padding: 12 }} /> // token-dışı:`,
    ],
    passes: [
      `<div style={{ padding: 'var(--tg-space-md)', width: '100%', flexGrow: 1, opacity: 0.5 }} />`,
      `<View style={{ padding: t.space.md, backgroundColor: t.surface.default }} />`,
      `const styles = StyleSheet.create({ box: { marginTop: 0, borderWidth: 1 } });`,
      `const rows = [{ value: 12, label: 'Twelve' }];`,
      `<use href="#fade" />`,
      `// token-dışı: haritanın çizim ölçüsü\n<div style={{ width: 320 }} />`,
    ],
  },
  'known-token': {
    fails: [`<div style={{ gap: 'var(--tg-space-medium)' }} />`, `<div style={{ color: 'var(--tg-ref-purple-500)' }} />`],
    passes: [`<div style={{ gap: 'var(--tg-space-md)' }} />`, '<div style={{ font: `var(--tg-type-control-${size})` }} />'],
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
    passes: [`<div style={{ boxShadow: 'none', backgroundColor: 'var(--tg-surface-raised)' }} />`, `<div className="card" />`, `const query = { filter: 'done' };`],
  },
  'motion-properties': {
    fails: [
      `import { Animated } from 'react-native';`,
      `Animated.timing(value, { toValue: 1, useNativeDriver: false }).start();`,
      `<div style={{ transition: 'height var(--tg-motion-open)' }} />`,
      `<div style={{ transition: 'all var(--tg-motion-open)' }} />`,
      `box.animate([{ height: 0 }, { height: 'auto' }], options);`,
      `const style = useAnimatedStyle(() => ({ width: progress.value }));`,
      `setInterval(() => move(), 16);`,
      `const step = () => { box.style.left = x; requestAnimationFrame(step); };`,
    ],
    passes: [
      `import Animated from 'react-native-reanimated';`,
      `<div style={{ transition: 'transform var(--tg-motion-open), opacity var(--tg-motion-fade)' }} />`,
      `const style = useAnimatedStyle(() => ({ transform: [{ translateX: x.value }], opacity: 1 }));`,
      `requestAnimationFrame(() => box.focus());`,
    ],
  },
  'no-forbidden-copy': {
    fails: [
      `<Text>Wrong answer</Text>`,
      `<Text>Welcome to TOFYGO</Text>`,
      `<Text>Welcome to TOFY Go!</Text>`,
      `<Text>TOEFL practice</Text>`,
      `const ToeflScreen = () => null;`,
      `router.push('/toefl/listening');`,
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
      `<Text>Welcome to TofyGo!</Text>`,
      `<Text>{count} words to go</Text>`,
      `<TofyProvider audience="adult"><Text>Your child finished three listening tasks this week.</Text></TofyProvider>`,
      `const error = new Error('wrong key');`,
    ],
  },
  'no-deep-import': {
    fails: [`import { Button } from '@tofygo/react/src/Button/Button.tsx';`, `import { x } from '../../node_modules/@tofygo/react/dist/index.js';`, `import { Button } from '@tofygo/ui';`, `export * from '@tofygo/core';`],
    passes: [`import { Button } from '@tofygo/react';`, `import '@tofygo/react/styles.css';`, `import { ListenIcon } from '@tofygo/icons/icons/Listen';`],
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

test('her kuralın örneği var ve hazır ayarlar kuralları açar', () => {
  const names = Object.keys(lint.rules);
  assert.deepEqual(Object.keys(cases).sort(), names.sort());
  assert.deepEqual(Object.keys(recommended[0].rules ?? {}).sort(), names.map((name) => `tofygo/${name}`));
  // Bu depo bileşenin kendisini yazar: çıplak öğe burada beklenir.
  assert.deepEqual(Object.keys(system[0].rules ?? {}).sort(), names.filter((name) => name !== 'prefer-component').map((name) => `tofygo/${name}`));
});

test('uygulamanın kendi ESLint ayarında çalışır', async () => {
  const eslint = new ESLint({ overrideConfigFile: true, overrideConfig: [...lint.configs.recommended, { rules: { 'tofygo/no-forbidden-copy': ['error', { audience: 'parent' }] } }] });
  const [bad] = await eslint.lintText(`<Text style={{ color: '#fff' }}>Your child listened to the whole story twice this week.</Text>`, { filePath: 'Report.tsx' });
  assert.deepEqual(bad.messages.map((message) => message.ruleId), ['tofygo/no-raw-value']);
});

test('token adı ve değeri önerir', async () => {
  const [color] = await checkCode(`<div style={{ backgroundColor: '#8350DA' }} />`);
  assert.match(color.message, /fill\.primary\.default: var\(--tg-fill-primary-default\) on web, t\.fill\.primary\.default in React Native/);
  const [unknown] = await checkCode(`<div style={{ color: 'var(--tg-text-defualt)' }} />`);
  assert.match(unknown.message, /--tg-text-default/);
});

test('açık yollar paketlerin exports alanıyla aynıdır', () => {
  for (const [name, paths] of Object.entries(open)) {
    const { exports = {} } = JSON.parse(readFileSync(new URL(`../../${name}/package.json`, import.meta.url), 'utf8'));
    const real = Object.keys(exports).map((path) => path.slice(2)).filter((path) => path && path !== 'package.json');
    assert.deepEqual([...paths].sort(), real.sort(), name);
  }
});
