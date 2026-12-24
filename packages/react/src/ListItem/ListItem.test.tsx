import { userEvent } from 'vitest/browser';
import { listItemSizes } from '@tofygo/core';
import { ListenIcon } from '@tofygo/icons';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render, touchSize } from '../../test/render.tsx';
import { Stack } from '../Stack/Stack.tsx';
import { Text } from '../Text/Text.tsx';
import { List, ListItem } from './ListItem.tsx';

const noop = () => {};

describe('ListItem', () => {
  afterEach(() => vi.restoreAllMocks());

  it('liste adını ve satır sayısını söyler', async () => {
    const { getByRole } = await render(
      <List label="Games">
        <ListItem title="Memory Game" />
        <ListItem title="Flashcards" />
      </List>,
    );
    await expect.element(getByRole('list', { name: 'Games' })).toBeVisible();
    expect(getByRole('listitem').all()).toHaveLength(2);
  });

  it('satırın tamamı basılır, kenarındaki boşluk da', async () => {
    const onPress = vi.fn();
    const { getByRole, onSound, onHaptic } = await render(
      <Stack padding="md">
        <List>
          <ListItem title="Flashcards" onPress={onPress} />
        </List>
      </Stack>,
    );
    const row = getByRole('button', { name: 'Flashcards' });
    const { width, height } = row.element().getBoundingClientRect();
    await row.click({ position: { x: width - 3, y: height / 2 } });
    await row.click({ position: { x: 3, y: height / 2 } });
    expect(onPress).toHaveBeenCalledTimes(2);
    expect(onSound).toHaveBeenLastCalledWith('tap');
    expect(onHaptic).toHaveBeenLastCalledWith('tap');
  });

  it('klavyeyle gelinir, Enter ve Boşluk aynı işi yapar', async () => {
    const onPress = vi.fn();
    const { getByRole } = await render(<ListItem title="Flashcards" onPress={onPress} />);
    await userEvent.tab();
    await expect.element(getByRole('button')).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await userEvent.keyboard(' ');
    expect(onPress).toHaveBeenCalledTimes(2);
  });

  it('açıklaması ve sondaki bilgi adıyla birlikte okunur', async () => {
    const { getByRole, update } = await render(<ListItem title="Language" description="Buttons and menus" trailing="English" onPress={noop} />);
    await expect.element(getByRole('button', { name: 'Language Buttons and menus English', exact: true })).toBeVisible();
    await update(<ListItem title="Words" trailing={0} onPress={noop} />);
    await expect.element(getByRole('button', { name: 'Words 0', exact: true })).toBeVisible();
  });

  it('adresi olan satır bağlantıdır, geçişi uygulama yapıyorsa sayfa yenilenmez', async () => {
    const onPress = vi.fn();
    const prevented: boolean[] = [];
    const listener = (event: Event) => {
      prevented.push(event.defaultPrevented);
      event.preventDefault();
    };
    document.addEventListener('click', listener);
    const { getByRole, update } = await render(<ListItem title="Reports" href="/reports" onPress={onPress} />);
    const link = getByRole('link', { name: 'Reports' });
    await expect.element(link).toHaveAttribute('href', '/reports');
    await link.click();
    expect(onPress).toHaveBeenCalledOnce();
    await update(<ListItem title="Reports" href="/reports" />);
    await link.click();
    expect(prevented).toEqual([true, false]);
    document.removeEventListener('click', listener);
  });

  it('kapalı satır odaklanır ve okunur ama basılmaz, adresi de açılmaz', async () => {
    const onPress = vi.fn();
    const { getByRole, update } = await render(<ListItem title="Spell Sprint" disabled onPress={onPress} />);
    await userEvent.tab();
    const button = getByRole('button', { name: 'Spell Sprint' });
    await expect.element(button).toHaveFocus();
    await expect.element(button).toHaveAttribute('aria-disabled', 'true');
    await userEvent.keyboard('{Enter}');
    await button.click({ force: true });
    expect(onPress).not.toHaveBeenCalled();
    await update(<ListItem title="Spell Sprint" disabled href="/sprint" />);
    const link = getByRole('link', { name: 'Spell Sprint' });
    expect(link.element().hasAttribute('href')).toBe(false);
    await userEvent.tab();
    await expect.element(link).toHaveFocus();
  });

  it('seçim söylenir, seçilen satırda ok yerine onay işareti durur', async () => {
    const { container, getByRole, onSound, update } = await render(<ListItem title="Memory Game" selected={false} onPress={noop} />);
    await expect.element(getByRole('button')).toHaveAttribute('aria-pressed', 'false');
    await getByRole('button').click();
    expect(onSound).toHaveBeenCalledExactlyOnceWith('select');
    await update(<ListItem title="Memory Game" selected onPress={noop} />);
    await expect.element(getByRole('button')).toHaveAttribute('aria-pressed', 'true');
    expect(container.querySelector('.tg-mark')?.hasAttribute('data-visible')).toBe(true);
    expect(container.querySelector('.tg-list-item__arrow')).toBeNull();
    await update(<ListItem title="Memory Game" selected href="/memory" />);
    await expect.element(getByRole('link')).toHaveAttribute('aria-current', 'true');
    await update(<ListItem title="Memory Game" selected />);
    await expect.element(getByRole('button')).not.toBeInTheDocument();
    expect(container.textContent).toContain('(selected)');
  });

  it('yalnızca okunan satır kontrol değildir, oku yoktur', async () => {
    const { container } = await render(<ListItem title="Students" trailing={12} />);
    expect(container.querySelector('button, a, .tg-press, .tg-list-item__arrow')).toBeNull();
  });

  it('dışarı çıkan satır yeni sekmede açılır; çocuk ekranında basılmaz', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(noop);
    const row = <ListItem title="Contact us" href="https://example.com/contact" />;
    const { container, getByRole } = await render(row, { audience: 'adult' });
    await expect.element(getByRole('link', { name: 'Contact us (opens in a new tab)' })).toHaveAttribute('target', '_blank');
    expect(warn).not.toHaveBeenCalled();
    const child = await render(row);
    expect(child.container.querySelector('a, button')).toBeNull();
    expect(child.container.innerHTML).not.toContain('example.com');
    expect(warn).toHaveBeenCalledOnce();
    expect(container).toBeDefined();
  });

  it('boylar 40, 48 ve 56 px, boy verilmezse kitle belirler', async () => {
    const rows = (
      <List>
        {listItemSizes.map((size) => (
          <ListItem key={size} size={size} title="Go" icon={ListenIcon} testID={size} onPress={noop} />
        ))}
        <ListItem title="Go" icon={ListenIcon} testID="none" onPress={noop} />
      </List>
    );
    const child = await render(rows);
    const heights = (screen: typeof child) => [...listItemSizes, 'none'].map((id) => screen.getByTestId(id).element().getBoundingClientRect().height);
    expect(heights(child)).toEqual([40, 48, 56, 56]);
    await child.unmount();
    expect(heights(await render(rows, { audience: 'adult' }))).toEqual([40, 48, 56, 48]);
  });

  it('dokunma alanı en az 48 px, iki satır arası 8 px', async () => {
    const { getByRole } = await render(
      <List divided>
        <ListItem title="Language" size="sm" onPress={noop} />
        <ListItem title="Reminders" size="sm" onPress={noop} />
      </List>,
    );
    const [first, second] = getByRole('button').elements();
    expect(touchSize(first!).height).toBeGreaterThanOrEqual(48);
    expect(second!.getBoundingClientRect().top - first!.getBoundingClientRect().bottom).toBe(8);
  });

  it('satırın yazısı kabın öbür içeriğiyle aynı hizadadır', async () => {
    const { getByText } = await render(
      <>
        <Text>My things</Text>
        <ListItem title="Flashcards" onPress={noop} />
      </>,
    );
    expect(getByText('Flashcards').element().getBoundingClientRect().left).toBe(getByText('My things').element().getBoundingClientRect().left);
  });

  it('erişilebilirlik sorunu yok', async () => {
    const { container } = await render(
      <>
        <List label="Games" divided>
          <ListItem title="Memory Game" description="Find the pairs." icon={ListenIcon} onPress={noop} />
          <ListItem title="Reports" href="/reports" trailing="New" />
          <ListItem title="Contact us" href="https://example.com" />
          <ListItem title="Flashcards" selected onPress={noop} />
          <ListItem title="Match the Words" selected={false} onPress={noop} />
          <ListItem title="Spell Sprint" disabled onPress={noop} />
          <ListItem title="Word Detective" disabled href="/detective" />
          <ListItem title="Students" trailing={12} />
        </List>
        <ListItem title="One row" onPress={noop} />
      </>,
      { audience: 'adult' },
    );
    await expectNoAxeProblems(container);
  });
});
