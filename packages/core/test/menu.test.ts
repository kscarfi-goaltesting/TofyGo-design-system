import { describe, expect, it } from 'vitest';
import type { MenuEntry } from '../src/components/shared.ts';
import { menuGroups } from '../src/logic/index.ts';

const onPress = () => {};
const shape = (entries: MenuEntry[]) => menuGroups(entries).map(({ heading, isChoice, items }) => [heading ?? '', isChoice, items.map((item) => item.id).join()]);

describe('menü bölümleri', () => {
  it('ayırıcı ve başlık yeni bölüm açar, boş bölüm çizilmez', () => {
    expect(
      shape([
        { type: 'separator', id: 's0' },
        { id: 'rename', label: 'Rename', onPress },
        { type: 'separator', id: 's1' },
        { type: 'heading', id: 'share', label: 'Share' },
        { id: 'email', label: 'Email', onPress },
        { id: 'print', label: 'Print', onPress },
        { type: 'separator', id: 's2' },
      ]),
    ).toEqual([
      ['', false, 'rename'],
      ['Share', false, 'email,print'],
    ]);
  });

  it('silme maddesi ve seçimler kendi bölümüne geçer', () => {
    expect(
      shape([
        { id: 'rename', label: 'Rename', onPress },
        { id: 'names', label: 'Show names', selected: true, onPress },
        { id: 'photos', label: 'Show stamps', selected: false, onPress },
        { id: 'delete', label: 'Delete', tone: 'critical', onPress },
      ]),
    ).toEqual([
      ['', false, 'rename'],
      ['', true, 'names,photos'],
      ['', false, 'delete'],
    ]);
  });

  it('başlığın altındaki seçimler başlıkta kalır', () => {
    expect(shape([{ type: 'heading', id: 'show', label: 'Show' }, { id: 'names', label: 'Names', selected: true, onPress }])).toEqual([['Show', true, 'names']]);
  });
});
