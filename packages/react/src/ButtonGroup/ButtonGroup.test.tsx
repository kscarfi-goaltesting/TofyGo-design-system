import { userEvent } from 'vitest/browser';
import { controlSizes } from '@ds/core';
import { MinusIcon, PlusIcon, SlowIcon, SubtitlesIcon } from '@ds/icons';
import { describe, expect, it } from 'vitest';
import { expectNoAxeProblems, render, touchGap, touchSize } from '../../test/render.tsx';
import { Button } from '../Button/Button.tsx';
import { IconButton } from '../IconButton/IconButton.tsx';
import { ToggleButton } from '../ToggleButton/ToggleButton.tsx';
import { ButtonGroup } from './ButtonGroup.tsx';

const two = [
  <Button key="smaller" variant="secondary" icon={MinusIcon}>
    Smaller
  </Button>,
  <Button key="bigger" variant="secondary" icon={PlusIcon}>
    Bigger
  </Button>,
];
const box = (element: Element) => element.getBoundingClientRect();
const buttonsIn = (container: Element) => [...container.querySelectorAll('button')];
/** Sol üst, sağ üst, sağ alt, sol alt. */
const corners = (element: Element, layer?: string) => {
  const style = getComputedStyle(element, layer);
  return [style.borderTopLeftRadius, style.borderTopRightRadius, style.borderBottomRightRadius, style.borderBottomLeftRadius].map(parseFloat);
};
const px = (token: string) => parseFloat(getComputedStyle(document.documentElement).getPropertyValue(`--ds-${token}`));
/** Köşenin sayısını marka verir. Aynı sırayla `O` butonun kendi köşesi, `i` komşuya bakan küçük köşedir. */
const expected = (order: string, size = 'lg', line = 0) => [...order].map((corner) => Math.max(0, px(corner === 'O' ? `button-radius-${size}` : 'button-group-radius') - line));

describe('ButtonGroup', () => {
  it('adını söyler, boyunu ve biçimini içindeki bütün butonlara verir', async () => {
    const { container, getByRole } = await render(
      <ButtonGroup label="Text size" size="sm" shape="pill" layout="spaced">
        <Button size="xl" shape="rounded">
          Smaller
        </Button>
        <IconButton size="xs" icon={PlusIcon} label="Bigger" />
        <ToggleButton icon={SlowIcon}>Slow</ToggleButton>
      </ButtonGroup>,
    );
    await expect.element(getByRole('group', { name: 'Text size' })).toBeVisible();
    for (const button of buttonsIn(container)) {
      expect(box(button).height).toBe(40);
      expect(corners(button)).toEqual([20, 20, 20, 20]);
    }
  });

  it('bitişik butonların arası 2 px, yalnızca dıştaki köşeler büyüktür', async () => {
    const { container } = await render(
      <ButtonGroup label="Reading help" size="md" shape="rounded">
        <ToggleButton icon={SubtitlesIcon} defaultSelected>
          Captions
        </ToggleButton>
        <Button variant="secondary">Say it</Button>
        <ToggleButton icon={SlowIcon}>Slow</ToggleButton>
      </ButtonGroup>,
    );
    const [first, middle, last] = buttonsIn(container) as unknown as [HTMLElement, HTMLElement, HTMLElement];
    expect([box(middle).left - box(first).right, box(last).left - box(middle).right].map((gap) => Math.round(gap * 10) / 10)).toEqual([2, 2]);
    expect(corners(first)).toEqual(expected('OiiO', 'md'));
    expect(corners(middle)).toEqual(expected('iiii'));
    expect(corners(last)).toEqual(expected('iOOi', 'md'));
    // Açık zemin ve basılı ton da aynı köşededir; ton, varsa kenarın içinde kalır.
    expect(corners(first.querySelector('.ds-state')!)).toEqual(expected('OiiO', 'md'));
    expect(corners(first, '::before')).toEqual(expected('OiiO', 'md'));
    expect(corners(last, '::before')).toEqual(expected('iOOi', 'md', px('line-width-control')));
  });

  it('satıra sığmayan bitişik grup bir bütün olarak alt alta iner, yer açılınca geri döner', async () => {
    const { container, getByTestId } = await render(
      <div data-testid="kap" style={{ width: 200 }}>
        <ButtonGroup label="Text size" shape="rounded">
          {two}
        </ButtonGroup>
      </div>,
    );
    const [first, last] = buttonsIn(container) as unknown as [HTMLElement, HTMLElement];
    expect(Math.round(box(last).top - box(first).bottom)).toBe(2);
    expect(box(first).width).toBe(box(last).width);
    expect(corners(first)).toEqual(expected('OOii'));
    expect(corners(last)).toEqual(expected('iiOO'));
    getByTestId('kap').element().setAttribute('style', 'width: 500px');
    await expect.poll(() => box(last).top).toBe(box(first).top);
    expect(corners(first)).toEqual(expected('OiiO'));
  });

  it('alt alta duran ikonlar bir sütunda, yazılar bir sütundadır; ikonsuz grupta yazı ortadadır', async () => {
    const { getByTestId } = await render(
      <>
        <div data-testid="dar" style={{ inlineSize: 300 }}>
          <ButtonGroup label="Reading help" size="md">
            <ToggleButton icon={SubtitlesIcon}>Captions</ToggleButton>
            <ToggleButton icon={SlowIcon}>Slow</ToggleButton>
            <Button variant="quiet" icon={PlusIcon}>
              Bigger words
            </Button>
          </ButtonGroup>
        </div>
        <ButtonGroup testID="ikonsuz" label="Story" orientation="vertical" size="md">
          <Button variant="secondary">Listen again</Button>
          <Button variant="secondary">Read</Button>
        </ButtonGroup>
      </>,
    );
    const lefts = (group: Element, part: string) => buttonsIn(group).map((button) => Math.round(box(button.querySelector(part)!).left));
    const narrow = getByTestId('dar').element();
    await expect.poll(() => new Set(buttonsIn(narrow).map((button) => box(button).top)).size).toBe(3);
    for (const part of ['.ds-icon', '.ds-button__label']) expect(new Set(lefts(narrow, part)).size).toBe(1);
    const [long, short] = buttonsIn(getByTestId('ikonsuz').element()).map((button) => box(button.querySelector('.ds-button__label')!));
    expect(Math.abs(long!.left + long!.width / 2 - short!.left - short!.width / 2)).toBeLessThanOrEqual(1);
  });

  it('aralıklı butonların dokunma alanları arasında her boyda en az 8 px kalır, sığmayan alt satıra iner', async () => {
    for (const size of controlSizes) {
      const { container, unmount } = await render(
        <div style={{ width: 170 }}>
          <ButtonGroup label="Map" size={size} layout="spaced">
            <IconButton icon={MinusIcon} label="Smaller" />
            <IconButton icon={PlusIcon} label="Bigger" />
            <Button>Find me</Button>
          </ButtonGroup>
        </div>,
        { audience: 'adult' },
      );
      const buttons = buttonsIn(container);
      expect(touchGap(buttons), size).toBeGreaterThanOrEqual(8);
      expect(box(buttons[1]!).top).toBe(box(buttons[0]!).top);
      expect(box(buttons[2]!).top).toBeGreaterThan(box(buttons[0]!).bottom);
      await unmount();
    }
  });

  it('bitişik küçük butonların dokunma alanı 48 px’tir ve komşuya taşmaz', async () => {
    for (const orientation of ['horizontal', 'vertical'] as const) {
      const { container, unmount } = await render(
        <ButtonGroup label="Map" size="xs" orientation={orientation}>
          <IconButton icon={MinusIcon} label="Smaller" variant="secondary" />
          <IconButton icon={PlusIcon} label="Bigger" variant="secondary" />
        </ButtonGroup>,
        { audience: 'adult' },
      );
      const buttons = buttonsIn(container);
      for (const button of buttons) {
        expect(touchSize(button).width).toBeGreaterThanOrEqual(48);
        expect(touchSize(button).height).toBeGreaterThanOrEqual(48);
      }
      expect(touchGap(buttons)).toBe(2);
      await unmount();
    }
  });

  it('bütün genişlikte butonlar eşittir; yazısı paya sığmayan kendi yerini alır', async () => {
    const { container, update } = await render(
      <div style={{ width: 400 }}>
        <ButtonGroup label="Text size" fullWidth>
          {two}
        </ButtonGroup>
      </div>,
    );
    expect(buttonsIn(container).map((button) => box(button).width)).toEqual([199, 199]);
    await update(
      <div style={{ width: 400 }}>
        <ButtonGroup label="Story" fullWidth size="md">
          <Button>Listen to the whole story</Button>
          <Button>Go</Button>
        </ButtonGroup>
      </div>,
    );
    const [long, short] = buttonsIn(container) as unknown as [HTMLElement, HTMLElement];
    expect(box(long).height).toBe(48);
    expect(box(long).width).toBeGreaterThan(199);
    expect(Math.round(box(long).width + box(short).width)).toBe(398);
  });

  it('bütün genişlikte yazılı butonun yanındaki ikon kare kalır, yalnız ikonlar yeri bölüşür', async () => {
    const { container } = await render(
      <div style={{ width: 400 }}>
        <ButtonGroup label="Print" fullWidth>
          <Button>Print</Button>
          <IconButton icon={PlusIcon} label="More ways" variant="secondary" />
        </ButtonGroup>
        <ButtonGroup label="Map" fullWidth>
          <IconButton icon={MinusIcon} label="Smaller" />
          <IconButton icon={PlusIcon} label="Bigger" />
        </ButtonGroup>
      </div>,
    );
    expect(buttonsIn(container).map((button) => box(button).width)).toEqual([342, 56, 199, 199]);
  });

  it('süren işin gizli duyurusu köşeleri bozmaz', async () => {
    const { container } = await render(
      <ButtonGroup label="Report" shape="rounded">
        <Button loading loadingLabel="Printing">
          Print
        </Button>
        <Button loading loadingLabel="Sending">
          Send
        </Button>
      </ButtonGroup>,
    );
    const [first, last] = buttonsIn(container) as unknown as [HTMLElement, HTMLElement];
    expect(container.querySelectorAll('[role="status"]').length).toBeGreaterThan(0);
    expect(corners(first)).toEqual(expected('OiiO'));
    expect(corners(last)).toEqual(expected('iOOi'));
  });

  it('sağdan sola yazıda büyük köşeler yine dıştadır', async () => {
    const { container } = await render(
      <div dir="rtl">
        <ButtonGroup label="Text size" shape="rounded">
          {two}
        </ButtonGroup>
      </div>,
    );
    const [first, last] = buttonsIn(container) as unknown as [HTMLElement, HTMLElement];
    expect(box(first).left).toBeGreaterThan(box(last).left);
    expect(corners(first)).toEqual(expected('iOOi'));
    expect(corners(last)).toEqual(expected('OiiO'));
  });

  it('her buton kendi Tab durağıdır', async () => {
    const { getByRole } = await render(<ButtonGroup label="Text size">{two}</ButtonGroup>);
    await userEvent.tab();
    await expect.element(getByRole('button', { name: 'Smaller' })).toHaveFocus();
    await userEvent.tab();
    await expect.element(getByRole('button', { name: 'Bigger' })).toHaveFocus();
  });

  it('erişilebilirlik sorunu yok', async () => {
    const { container } = await render(
      <>
        <ButtonGroup label="Text size">{two}</ButtonGroup>
        <ButtonGroup label="Story" layout="spaced">
          {two}
        </ButtonGroup>
      </>,
    );
    await expectNoAxeProblems(container);
  });
});
