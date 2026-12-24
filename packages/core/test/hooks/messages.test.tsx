import { useState } from 'react';
import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-react';
import { configure } from 'vitest-browser-react/pure';
import { commonTexts, LocaleProvider, MessagesProvider, ParentGateTexts, useLocale, useMessages } from '../../src/messages/index.ts';

configure({ reactStrictMode: true });

function Words({ id }: { id: string }) {
  const common = useMessages(commonTexts);
  const gate = useMessages(ParentGateTexts);
  const { locale, tag } = useLocale();
  return (
    <p data-testid={id} lang={tag}>
      {[locale, common.close, common.next, gate.question(14, 6)].join(' | ')}
    </p>
  );
}

const text = (id: string) => document.querySelector(`[data-testid="${id}"]`)?.textContent?.replaceAll('\u00a0', ' ');

describe('LocaleProvider', () => {
  it('sağlayıcı yoksa İngilizcedir', async () => {
    await render(<Words id="alone" />);
    expect(text('alone')).toBe('en | Close | Next | What is 14 × 6?');
  });

  it('Türkçe ekranın içindeki çocuk bölümü İngilizce kalır', async () => {
    await render(
      <LocaleProvider locale="tr" messages={{ common: { close: 'Bitti' } }}>
        <Words id="parent" />
        <LocaleProvider locale="en">
          <Words id="child" />
        </LocaleProvider>
        <MessagesProvider messages={{ common: { next: 'İleri' } }}>
          <Words id="near" />
        </MessagesProvider>
      </LocaleProvider>,
    );
    expect(text('parent')).toBe('tr | Bitti | Sonraki | 14 × 6 kaç eder?');
    expect(text('child')).toBe('en | Close | Next | What is 14 × 6?');
    expect(text('near')).toBe('tr | Bitti | İleri | 14 × 6 kaç eder?');
  });

  it('dil değişince metin yerinde değişir', async () => {
    function Page() {
      const [locale, setLocale] = useState<'en' | 'tr'>('en');
      return (
        <LocaleProvider locale={locale}>
          <button type="button" onClick={() => setLocale('tr')}>
            Türkçe
          </button>
          <Words id="page" />
        </LocaleProvider>
      );
    }
    const screen = await render(<Page />);
    await screen.getByRole('button').click();
    await expect.poll(() => text('page')).toBe('tr | Kapat | Sonraki | 14 × 6 kaç eder?');
  });
});
