import { useState } from 'react';
import { page, userEvent } from 'vitest/browser';
import { afterEach, describe, expect, it } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { List, ListItem } from '../ListItem/ListItem.tsx';
import { SplitView } from './SplitView.tsx';

function Reports({ listWidth, length }: { listWidth?: 'sm' | 'md'; length?: number }) {
  const [picked, setPicked] = useState('Deniz');
  const [open, setOpen] = useState(false);
  const pick = (name: string) => () => {
    setPicked(name);
    setOpen(true);
  };
  return (
    <SplitView
      listLabel="Reports"
      detailLabel={picked}
      listWidth={listWidth}
      showDetail={open}
      onBack={() => setOpen(false)}
      list={
        <List label="Reports">
          {['Deniz', 'Ada', 'Can'].map((name) => (
            <ListItem key={name} title={name} selected={name === picked} onPress={pick(name)} />
          ))}
        </List>
      }
      detail={
        <div style={{ blockSize: length }}>
          <button type="button">{`Print ${picked}`}</button>
        </div>
      }
    />
  );
}
const adult = { audience: 'adult' } as const;

describe('SplitView', () => {
  afterEach(() => page.viewport(414, 896));

  it('dar kapta ayrıntı listenin yerine gelir; dönünce odak basılan satırdadır', async () => {
    await page.viewport(390, 800);
    const { getByRole, container } = await render(<Reports />, adult);
    expect(getByRole('region', { name: 'Deniz' }).elements()).toHaveLength(0);
    await userEvent.click(getByRole('button', { name: 'Ada' }));
    await expect.element(getByRole('region', { name: 'Ada' })).toHaveFocus();
    expect(getByRole('region', { name: 'Reports' }).elements()).toHaveLength(0);
    await expectNoAxeProblems(container);
    await userEvent.keyboard('{Tab}{Enter}');
    await expect.element(getByRole('button', { name: 'Ada' })).toHaveFocus();
  });

  it('kaydırılmış listeden açılan ayrıntı başından görünür; dönünce basılan satır yerindedir', async () => {
    await page.viewport(390, 600);
    const { getByRole, getByTestId } = await render(
      <div data-testid="screen" style={{ blockSize: 400, overflow: 'auto' }}>
        <div style={{ blockSize: 300 }} />
        <Reports length={900} />
        <div style={{ blockSize: 400 }} />
      </div>,
      adult,
    );
    const screen = getByTestId('screen').element();
    const seen = (part: Element) => {
      const [box, room] = [part.getBoundingClientRect(), screen.getBoundingClientRect()];
      return box.top >= room.top && box.bottom <= room.bottom;
    };
    const row = getByRole('button', { name: 'Can' });
    row.element().scrollIntoView({ block: 'start' });
    expect(seen(row.element())).toBe(true);
    await userEvent.click(row);
    const back = getByRole('button', { name: 'Back to Reports' });
    await expect.poll(() => seen(back.element())).toBe(true);
    await userEvent.click(back);
    await expect.element(row).toHaveFocus();
    expect(seen(row.element())).toBe(true);
  });

  it('geniş kapta ikisi yan yanadır, geri butonu yoktur ve odak listede kalır', async () => {
    await page.viewport(1024, 768);
    const { getByRole, container } = await render(<Reports />, adult);
    await userEvent.click(getByRole('button', { name: 'Can' }));
    await expect.element(getByRole('button', { name: 'Print Can' })).toBeVisible();
    await expect.element(getByRole('button', { name: 'Can', exact: true })).toHaveFocus();
    expect(getByRole('button', { name: 'Back to Reports' }).elements()).toHaveLength(0);
    expect(container.querySelector('.ds-split-view__list')!.getBoundingClientRect().width).toBe(280);
    await expectNoAxeProblems(container);
  });

  it('geniş liste ayrıntıya yer kalmadan yan yana gelmez', async () => {
    await page.viewport(700, 800);
    const { getByRole, update } = await render(<Reports listWidth="md" />, adult);
    expect(getByRole('region').elements()).toHaveLength(1);
    await update(<Reports listWidth="sm" />);
    expect(getByRole('region').elements()).toHaveLength(2);
  });
});
