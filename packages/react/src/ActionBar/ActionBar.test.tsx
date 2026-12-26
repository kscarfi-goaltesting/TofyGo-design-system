import { page } from 'vitest/browser';
import { afterEach, describe, expect, it } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { Button } from '../Button/Button.tsx';
import { FeedbackBar } from '../FeedbackBar/FeedbackBar.tsx';
import { SafeAreaScreen } from '../SafeAreaScreen/SafeAreaScreen.tsx';
import { Stack } from '../Stack/Stack.tsx';
import { Text } from '../Text/Text.tsx';
import { ActionBar } from './ActionBar.tsx';

const box = (name: string) => page.getByRole('button', { name }).element().getBoundingClientRect();

describe('ActionBar', () => {
  afterEach(() => page.viewport(414, 896));

  it('dar kapta ana buton satırı doldurur, ikincil önce gelir ve yanında durur', async () => {
    const { container } = await render(
      <div style={{ inlineSize: 390 }}>
        <ActionBar secondary={<Button variant="quiet">Skip</Button>}>
          <Button>Check</Button>
        </ActionBar>
      </div>,
    );
    const row = container.querySelector('.ds-action-bar__row')!.getBoundingClientRect();
    expect(box('Skip').left).toBeCloseTo(row.left, 0);
    expect(box('Check').right).toBeCloseTo(row.right, 0);
    expect(box('Check').top).toBe(box('Skip').top);
    expect(box('Check').width).toBeGreaterThan(row.width / 2);
  });

  it('sığmayan ikincil buton üst satıra çıkar, ikisi de satırı doldurur', async () => {
    const { container } = await render(
      <div style={{ inlineSize: 320 }}>
        <ActionBar secondary={<Button variant="secondary">Listen to the story again</Button>}>
          <Button>Start the next lesson</Button>
        </ActionBar>
      </div>,
    );
    const { width } = container.querySelector('.ds-action-bar__row')!.getBoundingClientRect();
    expect(box('Listen to the story again').bottom).toBeLessThan(box('Start the next lesson').top);
    expect(box('Listen to the story again').width).toBeCloseTo(width, 0);
    expect(box('Start the next lesson').width).toBeCloseTo(width, 0);
  });

  it('geniş kapta buton kendi genişliğinde, içerik sütununun sonundadır', async () => {
    await page.viewport(1280, 800);
    const { container } = await render(
      <div style={{ inlineSize: 1200 }}>
        <ActionBar>
          <Button>Check</Button>
        </ActionBar>
      </div>,
    );
    const row = container.querySelector('.ds-action-bar__row')!.getBoundingClientRect();
    expect(row.width).toBe(680);
    expect(box('Check').right).toBeCloseTo(row.right, 0);
    expect(box('Check').width).toBeLessThan(200);
  });

  it('yerini sonuç çubuğu alınca ortadaki içerik zıplamaz', async () => {
    await page.viewport(1280, 800);
    const screen = (checked: boolean) => (
      <SafeAreaScreen
        footer={
          checked ? (
            <FeedbackBar kind="correct" onAction={() => {}} keepSpace />
          ) : (
            <ActionBar keepSpace>
              <Button>Check</Button>
            </ActionBar>
          )
        }
      >
        <Stack grow justify="center">
          <Text testID="board">board</Text>
        </Stack>
      </SafeAreaScreen>
    );
    const { getByTestId, update } = await render(screen(false));
    const top = () => getByTestId('board').element().getBoundingClientRect().top;
    const before = top();
    await update(screen(true));
    expect(top()).toBeCloseTo(before, 0);
  });

  it('içerik kayarken altta kalır; sticky kapalıysa akışta durur', async () => {
    const scroller = (sticky: boolean) => (
      <div data-testid="scroller" style={{ blockSize: 300, overflow: 'auto' }}>
        <div style={{ blockSize: 900 }} />
        <ActionBar testID="bar" sticky={sticky}>
          <Button>Check</Button>
        </ActionBar>
      </div>
    );
    const { getByTestId, update } = await render(scroller(true));
    const gap = () => getByTestId('scroller').element().getBoundingClientRect().bottom - getByTestId('bar').element().getBoundingClientRect().bottom;
    expect(gap()).toBeCloseTo(0, 0);
    await update(scroller(false));
    expect(gap()).toBeLessThan(-300);
  });

  it('erişilebilirlik sorunu yok', async () => {
    const { container } = await render(
      <ActionBar secondary={<Button variant="quiet">Skip</Button>}>
        <Button>Check</Button>
      </ActionBar>,
    );
    await expectNoAxeProblems(container);
  });
});
