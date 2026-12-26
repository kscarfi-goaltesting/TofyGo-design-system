import { createRequire } from 'node:module';
const require = createRequire('/home/user/tofygo-design-system/packages/tokens/package.json');
const Color = require('colorjs.io').default ?? require('colorjs.io');
const d = (a: string, b: string) => new Color(a).deltaE(new Color(b), 'OK');
const lch = (h: string) => new Color(h).to('oklch').coords.map((n: number) => Math.round(n * 1000) / 1000).join(' ');
const show = (name: string, set: Record<string, string>) => {
  console.log('==', name);
  const keys = Object.keys(set);
  for (const k of keys) console.log(k.padEnd(12), set[k], lch(set[k]!));
  for (let i = 0; i < keys.length; i++) for (let j = i + 1; j < keys.length; j++) { const v = d(set[keys[i]!]!, set[keys[j]!]!); if (v < 0.036) console.log('  ', keys[i], keys[j], v.toFixed(4)); }
};
show('kerte bugün', { page: '#f5f7f8', record: '#f4f1ea', soft100: '#e6eef0', calm: '#d3e1e4', green: '#cfe6d8', play: '#d5dcec', accent: '#fbe3cc', red: '#f7e1dc', white: '#ffffff' });
show('kerte yeni', { page: '#f3f7f9', record: '#f3ecdc', soft100: '#e6eef0', calm: '#d3e1e4', green: '#c5ebcf', play: '#d3d6f2', accent: '#fbe2c2', red: '#fbdcd8', white: '#ffffff' });
show('pirpir yeni', { page: '#f3f7ff', record: '#ffefe4', soft100: '#e8edff', calm: '#d8e1ff', green: '#bff2e3', play: '#ffd6e6', accent: '#ffe8c7', red: '#ffe3e0', white: '#ffffff' });
