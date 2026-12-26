import { createRequire } from 'node:module';
const r=createRequire('/home/user/tofygo-design-system/package.json');
const ts=(await import(r.resolve('typescript-eslint'))).default; const rh=(await import(r.resolve('eslint-plugin-react-hooks'))).default;
export default ts.config({ignores:['**/dist/**','**/node_modules/**','.claude/**','packages/art/native/**','packages/*/src/data/**','docs/**']},...ts.configs.recommended,{files:['**/*.{ts,tsx}'],...rh.configs.flat['recommended-latest']});
