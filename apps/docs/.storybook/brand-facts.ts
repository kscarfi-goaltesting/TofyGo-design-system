import { readFileSync, readdirSync } from 'node:fs';
import { brandIds, readBrand } from '../../../packages/brand/build/read.ts';
import { outputOf } from '../../../packages/brand/build/write.ts';
import type { BrandFacts } from '../src/doc/brand-facts-types.ts';

const shown = { 'fill.primary.default': 'Ana buton', 'tone.calm.surface': 'Sakin zemin', 'tone.accent.surface': 'Vurgu', 'text.default': 'Yazı' };

/** Her markanın verdiği parçalar. Klasöründen ve derlenmiş token'larından okunur, elle yazılmaz. */
export const brandFacts = (): BrandFacts[] =>
  brandIds().map((id) => {
    const { json, fonts, emblem, character, sounds, haptics, music, pictures, has, path } = readBrand(id);
    const tokens = JSON.parse(readFileSync(`${outputOf(id, 'tokens')}/meta.json`, 'utf8')) as { id: string; value: string | { light: string } }[];
    const light = (name: string) => {
      const value = tokens.find((token) => token.id === name)!.value;
      return typeof value === 'string' ? value : value.light;
    };
    return {
      id,
      name: json.name,
      description: json.description,
      colors: Object.entries(shown).map(([token, use]) => ({ use, hex: light(token) })),
      fonts: [...new Set(fonts.faces.map(({ family }) => family))],
      pill: json.shape === 'pill',
      corner: light('radius.control.md'),
      ...(emblem && { emblem: emblem.name.tr }),
      ...(character && { character: { name: character.name, motions: Object.keys(character.motions).length, poses: Object.keys(character.poses).length } }),
      sounds: Object.keys(sounds ?? {}).length,
      feels: Object.keys(haptics?.feels ?? {}).length,
      music: Object.keys(music ?? {}).length,
      icons: has('icons') ? readdirSync(path('icons')).filter((file) => file.endsWith('.svg')).length : 0,
      words: Object.keys(pictures.words).length,
      cities: Object.keys(pictures.cities).length,
    };
  });
