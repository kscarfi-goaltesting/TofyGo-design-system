import { messageTones } from '@tofygo/core';
import { MicrophoneOffIcon } from '@tofygo/icons';
import { describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { Button } from '../Button/Button.tsx';
import { Alert } from './Alert.tsx';

describe('Alert', () => {
  it('ne tür bir haber olduğunu renkle değil kelimeyle de söyler', async () => {
    const words = { info: 'Note', correct: 'Done', 'not-yet': 'Not yet', critical: 'Important' };
    const { getByTestId } = await render(messageTones.map((tone) => <Alert key={tone} tone={tone} testID={tone} title="Report saved" />));
    for (const tone of messageTones) await expect.element(getByTestId(tone)).toHaveTextContent(`${words[tone]}: Report saved`);
  });

  it('sayfayla birlikte gelen bilgi ayrıca duyurulmaz', async () => {
    const { container } = await render(<Alert title="New words are ready">Open your notebook to see them.</Alert>);
    expect(container.querySelector('[role="status"], [role="alert"]')).toBeNull();
  });

  it('sonradan gelen bilgi başlığı ve açıklamasıyla duyurulur', async () => {
    const { getByRole, update } = await render(<p>Notebook</p>);
    await update(
      <Alert live tone="correct" title="Saved to your notebook">
        You have {12} words.
      </Alert>,
    );
    // Bölge önce boş gelir: okuyucu yalnızca değişen yazıyı söyler.
    expect(getByRole('status').element().textContent).toBe('');
    await expect.element(getByRole('status')).toHaveTextContent('Done: Saved to your notebook. You have 12 words.');
  });

  it('önemli bilgi beklemeden duyurulur', async () => {
    const { getByRole } = await render(<Alert live tone="critical" title="Your account closes today" />, { audience: 'adult' });
    await expect.element(getByRole('alert')).toHaveTextContent('Important: Your account closes today');
  });

  it('dar kapta eylem yazının altında, geniş kapta yanındadır', async () => {
    const onPress = vi.fn();
    const alert = (width: number) => (
      <div style={{ width }}>
        <Alert icon={MicrophoneOffIcon} title="Your microphone is off" action={<Button onPress={onPress}>Try again</Button>}>
          You can still listen and read.
        </Alert>
      </div>
    );
    const { getByRole, getByText, update } = await render(alert(342));
    const button = getByRole('button', { name: 'Try again' });
    const place = () => ({ text: getByText('Your microphone is off').element().getBoundingClientRect(), action: button.element().getBoundingClientRect() });
    expect(place().action.left).toBe(place().text.left);
    expect(place().action.top).toBeGreaterThan(place().text.bottom);
    await update(alert(660));
    expect(place().action.left).toBeGreaterThan(place().text.right);
    await button.click();
    expect(onPress).toHaveBeenCalledOnce();
  });

  it('erişilebilirlik sorunu yok', async () => {
    const { container } = await render(
      messageTones.map((tone) => (
        <Alert key={tone} tone={tone} live title="Report saved" action={<Button variant="quiet">Open</Button>}>
          Open it from the class page.
        </Alert>
      )),
    );
    await expectNoAxeProblems(container);
  });
});
