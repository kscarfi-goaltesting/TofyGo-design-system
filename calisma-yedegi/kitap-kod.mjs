// Kitaptaki tamamlanmış her tsx kutusunu (import'u olan) gerçek tiplerle derler. Geçici klasör sonunda silinir.
import { execFileSync } from 'node:child_process';
import { globSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
const root = '/home/user/tofygo-design-system/';
const homes = { web: `${root}apps/docs/.kod/`, native: `${root}apps/mobile/.kod/` };
for (const dir of Object.values(homes)) { rmSync(dir, { recursive: true, force: true }); mkdirSync(dir, { recursive: true }); }
const count = { web: 0, native: 0, parca: 0 };
for (const file of globSync('kitap/**/*.md', { cwd: root }).sort()) {
  let n = 0;
  for (const [, code] of readFileSync(root + file, 'utf8').matchAll(/```tsx[^\n]*\n([\s\S]*?)```/g)) {
    n++;
    if (!/^import /m.test(code) || code.includes('// bileşenin içinde')) { count.parca++; continue; }
    const side = /from '(react-native|@tofygo\/react-native|expo[^']*|react-native-[^']*)'/.test(code) ? 'native' : 'web';
    writeFileSync(`${homes[side]}${file.replace(/^kitap\//, '').replace(/\.md$/, '').replaceAll('/', '__')}__${n}.tsx`, `${code}\nexport {};\n`);
    count[side]++;
  }
}
for (const [side, dir] of Object.entries(homes)) {
  const base = side === 'web' ? '../tsconfig.json' : '../tsconfig.json';
  writeFileSync(`${dir}tsconfig.json`, JSON.stringify({ extends: base, compilerOptions: { noEmit: true, noUnusedLocals: false, noUnusedParameters: false }, include: ['*.tsx', 'css.d.ts'], exclude: [] }));
  writeFileSync(`${dir}css.d.ts`, "declare module '*.css';\ndeclare module '*.mp3' { const id: number; export default id; }\n");
  let out = '';
  try { execFileSync('npx', ['tsc', '-p', dir], { cwd: root, encoding: 'utf8', maxBuffer: 1e8 }); } catch (error) { out = error.stdout; }
  const lines = out.split('\n').filter((line) => /error TS/.test(line));
  console.log(`${side}: ${count[side]} dosya, ${lines.length} hata`);
  for (const line of lines.slice(0, 30)) console.log('  ', line.replace(/^.*\.kod\//, '').slice(0, 260));
}
console.log(`import'suz ya da bileşen içine konacak parça: ${count.parca}`);
for (const dir of Object.values(homes)) rmSync(dir, { recursive: true, force: true });
