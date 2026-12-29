import { page, userEvent } from 'vitest/browser';
import { emblemShape } from '@ds/brand';
import { skillProgressSizes, resetWarnings, timing, type SkillSet } from '@ds/core';
import { getTokens } from '@ds/tokens/native';
import { describe, expect, it, vi } from 'vitest';
import { curveSets, expectSameMotion, segmentFrames } from '../../test/ease.ts';
import { canForceColors, withForcedColors } from '../../test/forced.ts';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { SkillProgress } from './SkillProgress.tsx';

const full = (container: Element) => [...container.querySelectorAll('.ds-emblem__segment')].map((segment) => segment.hasAttribute('data-full'));
const all: SkillSet = { reading: true, listening: true, speaking: true, writing: true };

describe('SkillProgress', () => {
  it('dört parçayı tek cümlede okur, yüzde söylemez', async () => {
    const { container, getByRole } = await render(<SkillProgress city="London" skills={{ writing: true, reading: true }} showLabels />);
    await expect.element(getByRole('img', { name: 'London. Reading and writing done, listening and speaking next.' })).toBeVisible();
    expect(container.textContent).not.toContain('%');
    await expectNoAxeProblems(container);
  });

  it('parçaların sırası verinin sırasından gelmez', async () => {
    const { container } = await render(<SkillProgress skills={{ writing: true, reading: true }} />);
    expect(full(container)).toEqual([true, false, false, true]);
  });

  it('yeni parça kendi notasını çalar, ilk çizim sessizdir', async () => {
    const { play, update } = await render(<SkillProgress skills={{ reading: true }} />);
    await update(<SkillProgress skills={{ reading: true, listening: true, speaking: true }} />);
    await expect.poll(() => play.mock.calls.flat()).toEqual(['skill-listening', 'skill-speaking']);
  });

  it('dokunuş dolumu bitirir, renk kalır', async () => {
    const { container, update } = await render(<SkillProgress skills={{}} />);
    await update(<SkillProgress skills={all} />);
    expect(container.querySelector('[data-playing]')).not.toBeNull();
    await userEvent.click(document.body);
    expect(container.querySelector('[data-playing]')).toBeNull();
    expect(full(container)).toEqual([true, true, true, true]);
    for (const layer of container.querySelectorAll('.ds-emblem__full')) expect(getComputedStyle(layer).opacity).toBe('1');
  });

  it('dolu parça boşalmaz; yeni şehirde amblem baştan başlar', async () => {
    resetWarnings();
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const { container, update } = await render(<SkillProgress skills={{ reading: true }} cityId="london" />);
    await update(<SkillProgress skills={{}} cityId="london" />);
    expect(full(container)).toEqual([true, false, false, false]);
    expect(warn).toHaveBeenCalledOnce();
    await update(<SkillProgress skills={{}} cityId="tokyo" />);
    expect(full(container)).toEqual([false, false, false, false]);
    warn.mockRestore();
  });

  it('boyları ölçekle aynıdır; en büyüğü ekran boyunun üçte biridir, 160 ile 400 px arasında kalır', async () => {
    const { container } = await render(skillProgressSizes.map((size) => <SkillProgress key={size} skills={{}} size={size} />));
    const sizes: Record<number, number[]> = {};
    for (const height of [390, 844, 1180, 1400]) {
      await page.viewport(820, height);
      sizes[height] = [...container.querySelectorAll('.ds-skill-progress__emblem')].map((emblem) => Math.round(emblem.getBoundingClientRect().width));
    }
    expect(sizes).toEqual({ 390: [48, 96, 160, 160], 844: [48, 96, 160, 279], 1180: [48, 96, 160, 389], 1400: [48, 96, 160, 400] });
  });

  it.each(curveSets)('dört parça ve gövde sırayla, %s kalkar, basar ve oturur; üç hareketi tek hareket gibi görünür', async (_, style) => {
    const emblem = (skills: SkillSet) => (
      <div style={style}>
        <SkillProgress skills={skills} />
      </div>
    );
    const { container, update } = await render(emblem({}));
    await update(emblem(all));
    const parts = [...container.querySelectorAll('.ds-emblem__segment'), ...container.querySelectorAll('.ds-emblem__base')];
    expect(parts).toHaveLength(emblemShape.base ? 5 : 4);
    const { segment } = getTokens().delay;
    // Gövde dördüncü parça oturunca başlar.
    const delays = [0, segment, 2 * segment, 3 * segment, 3 * segment + timing.emblemFill];
    parts.forEach((part, index) => expectSameMotion(part, segmentFrames(part, timing.emblemFill), { duration: timing.emblemFill, delay: delays[index]! }, [0, 60, 120, 160, 200, 270, 340]));
  });

  it('sıradaki parça kesik kenarla bekler, adı kalın yazar', async () => {
    const { container, update } = await render(<SkillProgress skills={{ reading: true, listening: true }} current="writing" showLabels />);
    const next = () => [...container.querySelectorAll('.ds-emblem__segment')].map((segment) => segment.hasAttribute('data-next'));
    expect(next()).toEqual([false, false, false, true]);
    expect(getComputedStyle(container.querySelector('.ds-emblem__segment[data-next] > :first-child')!).strokeDasharray).not.toBe('none');
    const weight = (text: string) => Number(getComputedStyle([...container.querySelectorAll('.ds-skill-progress__label')].find((label) => label.textContent === text)!).fontWeight);
    expect(weight('Writing')).toBeGreaterThan(weight('Reading'));
    expect(weight('Speaking')).toBe(weight('Reading'));
    await expectNoAxeProblems(container);
    // Dolan parça artık sıradaki değildir.
    await update(<SkillProgress skills={{ reading: true, listening: true, writing: true }} current="writing" showLabels />);
    expect(next()).toEqual([false, false, false, false]);
  });

  it.each([
    [320, 1],
    [240, 2],
  ])('%s px kapta adlar %s sıradadır, alt satırda tek ad kalmaz', async (width, rows) => {
    const { container } = await render(
      <div style={{ inlineSize: width }}>
        <SkillProgress skills={all} showLabels />
      </div>,
    );
    const tops = [...container.querySelectorAll('.ds-skill-progress__label')].map((label) => Math.round(label.getBoundingClientRect().top));
    expect(new Set(tops).size).toBe(rows);
    expect(tops[0]).toBe(tops[1]);
    expect(tops[2]).toBe(tops[3]);
  });

  it('adı kalınlaşan beceri yanındakileri kaydırmaz', async () => {
    const { container, update } = await render(<SkillProgress skills={{}} current="reading" showLabels />);
    const places = () => [...container.querySelectorAll('.ds-skill-progress__label')].map((label) => [label.getBoundingClientRect().left, label.getBoundingClientRect().width]);
    const before = places();
    await update(<SkillProgress skills={{ reading: true }} current="listening" showLabels />);
    expect(places()).toEqual(before);
    await update(<SkillProgress skills={all} showLabels />);
    expect(places()).toEqual(before);
  });

  it.each(['light', 'dark'] as const)('%s temada bekleyen becerinin ikonu yazısıyla aynı renktedir', async (theme) => {
    const { container } = await render(<SkillProgress skills={{ reading: true }} current="listening" showLabels />, { theme });
    const icons = [...container.querySelectorAll<SVGElement>('.ds-icon')];
    expect(icons).toHaveLength(4);
    for (const icon of icons.slice(1)) expect(getComputedStyle(icon).color).toBe(getComputedStyle(icon.parentElement!).color);
  });

  it.skipIf(!canForceColors)('yüksek karşıtlıkta dolu parça doludur, boş parça yalnızca çizgidir', () =>
    withForcedColors(async () => {
      const { container } = await render(<SkillProgress skills={{ reading: true }} />);
      const [done, waiting] = container.querySelectorAll('.ds-emblem__segment');
      const paint = (segment: Element, part: string) => getComputedStyle(segment.querySelector(part)!);
      expect(paint(done!, '.ds-emblem__full').opacity).toBe('1');
      expect(paint(done!, '.ds-emblem__full').fill).toBe(getComputedStyle(container.querySelector('.ds-emblem')!).color);
      expect(paint(waiting!, ':first-child').fill).toBe('none');
      expect(paint(waiting!, ':first-child').stroke).not.toBe('none');
      expect(paint(waiting!, '.ds-emblem__full').opacity).toBe('0');
    }));
});
