import { page } from 'vitest/browser';
import { afterEach, describe, expect, it } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { Heading } from '../Heading/Heading.tsx';
import { NavigationBar } from '../NavigationBar/NavigationBar.tsx';
import { Text } from '../Text/Text.tsx';
import { HomeIcon, PassportIcon } from '@tofygo/icons';
import { SafeAreaScreen } from './SafeAreaScreen.tsx';

const items = [
  { id: 'home', label: 'Home', icon: HomeIcon },
  { id: 'passport', label: 'Passport', icon: PassportIcon },
  { id: 'journey', label: 'Journey', icon: PassportIcon },
];
const menu = <NavigationBar items={items} value="home" testID="menu" />;

describe('SafeAreaScreen', () => {
  afterEach(() => page.viewport(390, 800));

  it('dış öğelere boy verilmese de ekranı doldurur, alt parça kenara dayanır', async () => {
    const screen = await render(
      <SafeAreaScreen testID="screen" footer={menu}>
        <Heading level={1}>My passport</Heading>
      </SafeAreaScreen>,
    );
    const box = screen.getByTestId('screen').element().getBoundingClientRect();
    expect(box.height).toBeGreaterThanOrEqual(window.innerHeight);
    const bar = screen.getByTestId('menu').element().getBoundingClientRect();
    expect(Math.round(bar.bottom)).toBe(Math.round(box.bottom));
    expect(Math.round(bar.width)).toBe(Math.round(box.width));
    await expectNoAxeProblems(screen.container);
  });

  it('uzun içerikte sayfa kayar, alt parça görünür kalır', async () => {
    const screen = await render(
      <SafeAreaScreen footer={menu}>
        {Array.from({ length: 40 }, (_, index) => (
          <Text key={index}>Stamp {index + 1}</Text>
        ))}
      </SafeAreaScreen>,
    );
    expect(document.documentElement.scrollHeight).toBeGreaterThan(window.innerHeight);
    expect(Math.round(screen.getByTestId('menu').element().getBoundingClientRect().bottom)).toBeLessThanOrEqual(window.innerHeight);
  });

  it('geniş ekranda içerik 680 pikselde durur ve ortalanır', async () => {
    await page.viewport(1280, 800);
    const screen = await render(
      <SafeAreaScreen>
        <div data-testid="inside">Istanbul</div>
      </SafeAreaScreen>,
    );
    const inside = screen.getByTestId('inside').element().getBoundingClientRect();
    expect(inside.width).toBe(680);
    expect(Math.round(inside.left + inside.right)).toBe(document.documentElement.clientWidth);
    await screen.update(
      <SafeAreaScreen width="wide">
        <div data-testid="inside">Class 4B</div>
      </SafeAreaScreen>,
    );
    expect(screen.getByTestId('inside').element().getBoundingClientRect().width).toBe(1280 - 2 * 24);
  });
});
