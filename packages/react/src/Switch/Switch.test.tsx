import { userEvent } from 'vitest/browser';
import { switchSizes } from '@ds/core';
import { describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { Switch } from './Switch.tsx';

describe('Switch', () => {
  it('anahtar olarak okunur, açıklaması bağlıdır', async () => {
    const { getByRole, container } = await render(
      <>
        <Switch label="Sound" description="Stories are read out loud." defaultChecked />
        <Switch label="Music" />
        <Switch label="Reminders" disabled />
        <Switch label="Report" disabled defaultChecked />
      </>,
    );
    const sound = getByRole('switch', { name: 'Sound' });
    await expect.element(sound).toBeChecked();
    await expect.element(sound).toHaveAccessibleDescription('Stories are read out loud.');
    await expectNoAxeProblems(container);
  });

  it('satırın neresine dokunulsa döner, açılış ve kapanış sesi ayrıdır', async () => {
    const onChange = vi.fn();
    const { getByRole, play } = await render(<Switch label="Sound" onChange={onChange} />);
    const row = getByRole('switch').element().closest('label')!;
    await userEvent.click(row, { position: { x: 12, y: 12 } });
    await userEvent.click(row);
    expect(onChange.mock.calls).toEqual([[true], [false]]);
    expect(play.mock.calls).toEqual([['switch-on'], ['switch-off']]);
    // Ses değişiklikten sonra istenir: efektleri açan anahtarın kendi sesi de duyulur.
    expect(play.mock.invocationCallOrder[0]).toBeGreaterThan(onChange.mock.invocationCallOrder[0]!);
  });

  it('klavyede Boşluk açar', async () => {
    const { getByRole } = await render(<Switch label="Sound" />);
    await userEvent.tab();
    await userEvent.keyboard(' ');
    await expect.element(getByRole('switch')).toBeChecked();
  });

  it('açılınca topuz her boyda öbür uca oturur, iki yanda aynı pay kalır', async () => {
    const { container } = await render(
      <>
        {switchSizes.map((size) => (
          <div key={size} data-row>
            <Switch label="Off" size={size} />
            <Switch label="On" size={size} defaultChecked />
          </div>
        ))}
      </>,
    );
    for (const row of container.querySelectorAll('[data-row]')) {
      const [off, on] = [...row.querySelectorAll('.ds-switch')].map((track) => {
        const [box, knob] = [track, track.querySelector('.ds-switch__knob')!].map((node) => node.getBoundingClientRect());
        return { start: knob!.left - box!.left, end: box!.right - knob!.right, top: knob!.top - box!.top };
      });
      expect(off!.start).toBeCloseTo(off!.top, 1);
      expect(on!.end).toBeCloseTo(off!.start, 1);
    }
    for (const knob of container.querySelectorAll('.ds-switch__knob')) {
      const [outer, inner] = [knob, knob.querySelector('.ds-icon')!].map((node) => node.getBoundingClientRect());
      expect(inner!.left + inner!.width / 2).toBeCloseTo(outer!.left + outer!.width / 2, 1);
      expect(inner!.top + inner!.height / 2).toBeCloseTo(outer!.top + outer!.height / 2, 1);
    }
  });

  it('kapalıyken dönmez', async () => {
    const onChange = vi.fn();
    const { getByRole } = await render(<Switch label="Sound" disabled onChange={onChange} />);
    await userEvent.click(getByRole('switch').element().closest('label')!, { force: true });
    await expect.element(getByRole('switch')).toBeDisabled();
    expect(onChange).not.toHaveBeenCalled();
  });
});
