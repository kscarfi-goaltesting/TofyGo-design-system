import type { ReactNode } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { resetWarnings, timestampFormats } from '@ds/core';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { AppProvider } from '../AppProvider/AppProvider.tsx';
import { Text } from '../Text/Text.tsx';
import { Timestamp } from './Timestamp.tsx';

const MINUTE = 60_000;
/** Okuyanın saati: 24 Aralık 2026 Perşembe, 17:40. */
const now = new Date(2026, 11, 24, 17, 40);
const ago = (minutes: number) => new Date(now.getTime() - minutes * MINUTE);

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date', 'setInterval', 'clearInterval'], now });
});
afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
});

const time = (container: Element) => container.querySelector('time')!;
const show = async (page: 'visible' | 'hidden') => {
  vi.spyOn(document, 'visibilityState', 'get').mockReturnValue(page);
  document.dispatchEvent(new Event('visibilitychange'));
  await new Promise(requestAnimationFrame);
};

describe('Timestamp', () => {
  it.each([
    ['az önce', ago(0.5), 'Just now', 'Az önce'],
    ['bir dakika önce', ago(1), '1 minute ago', '1 dakika önce'],
    ['saat dolmadan', ago(59.9), '59 minutes ago', '59 dakika önce'],
    ['bugün', new Date(2026, 11, 24, 9, 5), 'Today, 09:05', 'Bugün, 09:05'],
    ['bugün, daha gelmedi', new Date(2026, 11, 24, 18, 0), 'Today, 18:00', 'Bugün, 18:00'],
    ['dün', new Date(2026, 11, 23, 23, 59), 'Yesterday, 23:59', 'Dün, 23:59'],
    ['yarın', new Date(2026, 11, 25, 0, 0), 'Tomorrow, 00:00', 'Yarın, 00:00'],
    ['bu yıl', new Date(2026, 8, 3, 17, 40), 'Sep 3, 17:40', '3 Eyl, 17:40'],
    ['başka yıl', new Date(2025, 11, 31, 17, 40), 'December 31, 2025', '31 Aralık 2025'],
  ])('göreli yazılış, %s', async (_name, value, en, tr) => {
    const { container, update } = await render(<Timestamp value={value} />);
    await expect.element(time(container)).toHaveTextContent(en);
    await update(<AppProvider locale="tr"><Timestamp value={value} /></AppProvider>);
    expect(time(container).textContent).toBe(tr);
  });

  it('günü, saati ya da ikisini birden yazar; ISO metni ve milisaniye de okunur', async () => {
    const value = new Date(2026, 11, 3, 8, 5);
    const { container, update } = await render(<Timestamp value={value.toISOString()} format="day" />);
    expect(time(container).textContent).toBe('December 3, 2026');
    await update(<Timestamp value={value.getTime()} format="time" />);
    expect(time(container).textContent).toBe('08:05');
    await update(<Timestamp value={value} format="full" />);
    expect(time(container).textContent).toBe('December 3, 2026, 08:05');
  });

  it('makineye tam anı verir; tam tarih açıklamadır, zaten yazılıysa yinelenmez', async () => {
    const { container, update } = await render(<Timestamp value={ago(12)} />);
    expect(time(container).dateTime).toBe(ago(12).toISOString());
    await expect.element(time(container)).toHaveAccessibleDescription('December 24, 2026, 17:28');
    await update(<Timestamp value={ago(12)} format="full" />);
    expect(time(container).title).toBe('');
  });

  it('dakikada bir tazelenir; bütün anlar tek saatten beslenir', async () => {
    const { container, update } = await render(<>{Array.from({ length: 20 }, (_, index) => <Timestamp key={index} value={now} />)}</>);
    await expect.element(time(container)).toHaveTextContent('Just now');
    expect(vi.getTimerCount()).toBe(1);
    vi.advanceTimersByTime(MINUTE);
    await expect.element(time(container)).toHaveTextContent('1 minute ago');
    // Günü, saati yazan metin değişmez: onun için saat kurulmaz.
    await update(<Timestamp value={now} format="time" />);
    await expect.poll(() => vi.getTimerCount()).toBe(0);
  });

  it('sayfa arkadayken durur, dönünce beklemeden tazelenir', async () => {
    const { container } = await render(<Timestamp value={now} />);
    await show('hidden');
    await expect.poll(() => vi.getTimerCount()).toBe(0);
    vi.setSystemTime(now.getTime() + 25 * MINUTE);
    expect(time(container).textContent).toBe('Just now');
    await show('visible');
    await expect.element(time(container)).toHaveTextContent('25 minutes ago');
  });

  it('cümlenin içinde cümlenin boyunda ve rengindedir; istenirse kendi boyunu alır', async () => {
    const { container, update } = await render(
      <Text size="helper" tone="soft">
        Report sent <Timestamp value={ago(12)} />
      </Text>,
    );
    const looks = (element: Element) => {
      const { fontSize, lineHeight, color } = getComputedStyle(element);
      return { fontSize, lineHeight, color };
    };
    const sentence = looks(container.querySelector('p')!);
    expect(looks(time(container))).toEqual(sentence);
    await update(<Timestamp value={ago(12)} size="helper" tone="soft" />);
    expect(looks(time(container))).toEqual(sentence);
    await update(<Timestamp value={ago(12)} />);
    expect(looks(time(container))).not.toEqual(sentence);
  });

  it('cümlenin ortasında küçük harfle başlar, tam tarihi değişmez', async () => {
    const { container, update } = await render(<Timestamp value={ago(24 * 60)} lowercase />);
    expect(time(container)).toHaveTextContent('yesterday, 17:40');
    const full = time(container).title;
    await update(<Timestamp value={ago(24 * 60)} />);
    expect(time(container)).toHaveTextContent('Yesterday, 17:40');
    expect(time(container).title).toBe(full);
  });

  it('okunamayan değerin yeri boş kalır, geliştirici uyarılır', async () => {
    resetWarnings();
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const { container, update } = await render(<Timestamp value="yesterday" testID="when" />);
    for (const format of timestampFormats) {
      await update(<Timestamp value="yesterday" testID="when" format={format} />);
      expect(time(container).outerHTML).toBe('<time class="ds-text ds-timestamp" data-testid="when"></time>');
    }
    expect(warn).toHaveBeenCalledExactlyOnceWith(expect.stringContaining('"yesterday" bir an olarak okunamadı'));
  });

  it('sunucuda evrensel saatle yazılır, tarayıcıda okuyanın saatine geçer, uyarı vermez', async () => {
    const value = '2026-12-24T14:28:00Z';
    const reader = new Date(value);
    vi.setSystemTime(reader.getTime() + 12 * MINUTE);
    const page = (ui: ReactNode) => <AppProvider theme="light" contrast="normal">{ui}</AppProvider>;
    const all = page(timestampFormats.map((format) => <p key={format}><Timestamp value={value} format={format} /></p>));
    const html = renderToString(all);
    const lines = (root: Element) => [...root.querySelectorAll('time')].map((element) => element.textContent);
    const host = document.body.appendChild(document.createElement('div'));
    host.innerHTML = html;
    expect(lines(host)).toEqual(['December 24, 2026', 'December 24, 2026', '14:28 UTC', 'December 24, 2026, 14:28 UTC']);

    const problems = vi.fn();
    const error = vi.spyOn(console, 'error');
    const root = hydrateRoot(host, all, { onRecoverableError: problems });
    const clock = `${String(reader.getHours()).padStart(2, '0')}:${String(reader.getMinutes()).padStart(2, '0')}`;
    await expect.poll(() => lines(host)[0]).toBe('12 minutes ago');
    expect(lines(host)[2]).toBe(clock);
    expect(lines(host)[3]).toMatch(new RegExp(`, ${clock}$`));
    expect(problems).not.toHaveBeenCalled();
    expect(error).not.toHaveBeenCalled();
    root.unmount();
    host.remove();
  });

  it('dışarıdan yer, kimlik ve ref alır; erişilebilirlik sorunu yoktur', async () => {
    const ref = vi.fn();
    const { container } = await render(<Timestamp value={ago(12)} ref={ref} id="sent" className="mine" testID="when" />);
    expect(ref).toHaveBeenCalledWith(time(container));
    expect(time(container).id).toBe('sent');
    expect(time(container).classList).toContain('mine');
    expect(time(container).dataset.testid).toBe('when');
    await expectNoAxeProblems(container);
  });
});
