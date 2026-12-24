import { userEvent } from 'vitest/browser';
import { describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { JourneyMap } from './JourneyMap.tsx';

const stops = [
  { id: 'istanbul', name: 'Istanbul', city: 'istanbul' },
  { id: 'london', name: 'London', city: 'london' },
  { id: 'tokyo', name: 'Tokyo', city: 'tokyo' },
  { id: 'van', name: 'Van' },
] as const;
const said = (container: Element) => [...container.querySelectorAll('li')].map((stop) => stop.querySelector('.tg-hidden')!.textContent);
const walked = (container: Element) => container.querySelectorAll('[data-walked]').length;

describe('JourneyMap', () => {
  it('neredeydim, neredeyim, sırada ne var: üçünü de listede okur', async () => {
    const { container, getByRole } = await render(<JourneyMap label="Your journey" stops={stops} current="london" />);
    await expect.element(getByRole('list', { name: 'Your journey' })).toBeVisible();
    expect(said(container)).toEqual(['Istanbul, visited', 'London, you are here', 'Tokyo, next stop', 'Van, later on the road']);
    expect(walked(container)).toBe(6);
    expect(container.querySelector('button')).toBeNull();
    await expectNoAxeProblems(container);
  });

  it('yalnızca yeni yolu adım adım yürür, varınca bir kez haber verir', async () => {
    const arrive = vi.fn();
    const { container, getByText, update } = await render(<JourneyMap label="Your journey" stops={stops} current="istanbul" onArrive={arrive} />);
    expect(walked(container)).toBe(0);
    await update(<JourneyMap label="Your journey" stops={stops} current="london" onArrive={arrive} />);
    await expect.poll(() => walked(container)).toBeGreaterThan(0);
    expect(walked(container)).toBeLessThan(6);
    await expect.poll(() => arrive.mock.calls, { timeout: 3000 }).toEqual([['london']]);
    expect(walked(container)).toBe(6);
    await expect.element(getByText('You are in London.')).toBeInTheDocument();
  });

  it('dokunuş yürüyüşü bitirir', async () => {
    const arrive = vi.fn();
    const { container, update } = await render(<JourneyMap label="Your journey" stops={stops} current="istanbul" onArrive={arrive} />);
    await update(<JourneyMap label="Your journey" stops={stops} current="london" onArrive={arrive} />);
    await userEvent.click(document.body);
    expect(arrive).toHaveBeenCalledOnce();
    expect(walked(container)).toBe(6);
  });

  it('gezilen ve bulunulan durak butondur; eski şehre dönünce gezilenler kalır', async () => {
    const press = vi.fn();
    const { container, getByRole } = await render(<JourneyMap label="Your journey" stops={stops} current="istanbul" reached="tokyo" onPressStop={press} />);
    expect(container.querySelectorAll('button')).toHaveLength(3);
    await getByRole('button', { name: 'London, visited' }).click();
    expect(press).toHaveBeenCalledExactlyOnceWith('london');
    expect(walked(container)).toBe(12);
    await expectNoAxeProblems(container);
  });
});
