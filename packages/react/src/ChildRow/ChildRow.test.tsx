import { describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import { listItemSizes } from '@tofygo/core';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { List } from '../ListItem/ListItem.tsx';
import { ChildRow } from './ChildRow.tsx';

const adult = { audience: 'adult' } as const;

describe('ChildRow', () => {
  it('listede bir satırdır: ad bir kez okunur, tamamı dokunulur', async () => {
    const onPress = vi.fn();
    const screen = await render(
      <List label="Class 4B">
        <ChildRow name="Deniz" activity="Finished London, yesterday" onPress={onPress} />
        <ChildRow name="Ada" activity="Listening in Tokyo, today" />
      </List>,
      adult,
    );
    expect(screen.getByRole('listitem').elements()).toHaveLength(2);
    const row = screen.getByRole('button');
    await expect.element(row).toHaveAccessibleName(/^Deniz ?Finished London, yesterday$/);
    await userEvent.keyboard('{Tab}{Enter}');
    await userEvent.click(row);
    expect(onPress).toHaveBeenCalledTimes(2);
    expect(screen.onSound).toHaveBeenLastCalledWith('tap');
    await expectNoAxeProblems(screen.container);
  });

  it('adresi varsa bağlantı olur, seçilen satır söylenir, kapalı satır iş yapmaz', async () => {
    const onPress = vi.fn();
    const screen = await render(
      <>
        <ChildRow name="Mira" activity="Starts today" href="#mira" />
        <ChildRow name="Deniz" activity="Finished London" selected onPress={onPress} />
        <ChildRow name="Ada" activity="Joins on Monday" disabled onPress={onPress} />
      </>,
      adult,
    );
    await expect.element(screen.getByRole('link', { name: /Mira/ })).toHaveAttribute('href', '#mira');
    await expect.element(screen.getByRole('button', { name: /Deniz/ })).toHaveAttribute('aria-pressed', 'true');
    const off = screen.getByRole('button', { name: /Ada/ });
    await expect.element(off).toHaveAttribute('aria-disabled', 'true');
    await userEvent.click(off, { force: true });
    expect(onPress).not.toHaveBeenCalled();
  });

  it('her boyda en az 48 px yüksektir', async () => {
    const screen = await render(
      <>
        {listItemSizes.map((size) => (
          <ChildRow key={size} size={size} name="Deniz" activity="Finished London" onPress={() => {}} />
        ))}
      </>,
      adult,
    );
    for (const row of screen.getByRole('button').elements()) expect(row.getBoundingClientRect().height).toBeGreaterThanOrEqual(48);
  });
});
