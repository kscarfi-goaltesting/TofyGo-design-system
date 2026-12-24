import { describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import { listItemSizes } from '@tofygo/core';
import { ListeningIcon } from '@tofygo/icons';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { List } from '../ListItem/ListItem.tsx';
import { ActivityRow } from './ActivityRow.tsx';

const adult = { audience: 'adult' } as const;

describe('ActivityRow', () => {
  it('ne yapıldığını, ne zaman olduğunu ve sonucu yazar; dokunulmuyorsa Tab onu atlar', async () => {
    const screen = await render(
      <List label="Deniz today">
        <ActivityRow title="Listening in London" time="Today, 17:40" result="8 of 10 words" icon={ListeningIcon} />
      </List>,
      adult,
    );
    const row = screen.getByRole('listitem').element();
    expect(row.textContent).toBe('Listening in LondonToday, 17:408 of 10 words');
    expect(row.querySelector('button, a, [tabindex]')).toBeNull();
    await expectNoAxeProblems(screen.container);
  });

  it('dokunulan satır klavyeyle de basılır, adresi olan satır bağlantıdır', async () => {
    const onPress = vi.fn();
    const screen = await render(
      <>
        <ActivityRow title="Listening in London" time="Today, 17:40" onPress={onPress} />
        <ActivityRow title="Reading in Istanbul" time="Yesterday, 18:05" href="#reading" />
      </>,
      adult,
    );
    await userEvent.keyboard('{Tab}{Enter}{ }');
    expect(onPress).toHaveBeenCalledTimes(2);
    await expect.element(screen.getByRole('link', { name: /Reading in Istanbul/ })).toHaveAttribute('href', '#reading');
  });

  it.each(listItemSizes.flatMap((size) => [318, 460].map((width) => [size, width] as const)))('%s boyunda %i px kapta başlık bölünmez: sonuç ya yanındadır ya altında', async (size, width) => {
    const screen = await render(
      <div style={{ width, padding: 12 }}>
        <ActivityRow size={size} title="Listening in London" time="Today, 17:40, in the car on the way home" result="8 of 10 words" icon={ListeningIcon} onPress={() => {}} />
      </div>,
      adult,
    );
    const at = (part: string) => screen.container.querySelector(`.tg-list-item__${part}`)!.getBoundingClientRect();
    expect(at('title').height).toBeLessThan(2 * parseFloat(getComputedStyle(screen.container.querySelector('.tg-list-item__title')!).fontSize));
    if (width === 318) expect(at('trailing').top).toBeGreaterThanOrEqual(at('description').bottom);
    else expect(at('trailing').left).toBeGreaterThan(at('title').right);
  });

  it('uzun sonuç dar kapta yazının altına iner, taşmaz', async () => {
    const screen = await render(
      <div style={{ width: 240, padding: 12 }}>
        <ActivityRow title="Listening in London" time="Today, 17:40" result="Said the sentence twice on her own" icon={ListeningIcon} testID="row" />
      </div>,
      adult,
    );
    const row = screen.getByTestId('row').element();
    const trailing = row.querySelector('.tg-list-item__trailing')!.getBoundingClientRect();
    expect(trailing.top).toBeGreaterThanOrEqual(row.querySelector('.tg-list-item__text')!.getBoundingClientRect().bottom);
    expect(trailing.right).toBeLessThanOrEqual(row.getBoundingClientRect().right);
  });
});
