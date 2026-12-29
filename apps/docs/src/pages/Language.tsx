import { Fragment, useMemo, useState } from 'react';
import { enMessages, trMessages } from '@ds/core';
import { AppProvider, AnswerOption, Button, SearchField, Stack, Text, TextField } from '@ds/react';
import { TranslateIcon } from '@ds/icons';
import { List, PageRules, Table } from '../doc/kit.tsx';
import { Hero, Page, Section } from '../doc/layout.tsx';
import { Snippet } from '../doc/motion.tsx';
import { plainCode } from '../doc/tables.tsx';

/** Hazır metinler: işlev olanlar örnek değerle çağrılır. */
const samples: Record<string, unknown[]> = { default: ['London', 3, 5] };
function read(value: unknown): string {
  if (typeof value === 'string') return value;
  if (typeof value !== 'function') return '';
  for (const args of [[3, 10], ['London', ['PDF', 'CSV']], [['PDF', 'CSV']], ['London', '5 MB'], samples.default!]) {
    try {
      const text = (value as (...list: unknown[]) => unknown)(...args);
      if (typeof text === 'string' && !/NaN|undefined|\[object/.test(text)) return text;
    } catch {
      // Bu örnek değer bu metne uymuyor, sıradaki denenir.
    }
  }
  return '';
}
const messages = Object.entries(enMessages).map(([group, texts]) => ({
  group,
  rows: Object.entries(texts as Record<string, unknown>).map(([key, value]) => ({ key, en: read(value), tr: read((trMessages as unknown as Record<string, Record<string, unknown>>)[group]?.[key]) })),
}));

function Messages() {
  const [query, setQuery] = useState('');
  const text = query.toLocaleLowerCase('tr');
  const shown = useMemo(
    () => messages.map(({ group, rows }) => ({ group, rows: rows.filter((row) => row.en && (!text || [group, row.key, row.en, row.tr].some((word) => word.toLocaleLowerCase('tr').includes(text)))) })).filter(({ rows }) => rows.length > 0),
    [text],
  );
  return (
    <>
      <SearchField label="Metin ara" size="sm" value={query} onChange={setQuery} placeholder="Close, kapat, Toast…" resultCount={text ? shown.flatMap(({ rows }) => rows).length : undefined} emptyMessage="Sonuç yok. Daha kısa bir kelime deneyin." />
      <div className="doc-table doc-messages" tabIndex={0} role="region" aria-label="Hazır metinler tablosu">
        <table>
          <caption>Hazır metinler</caption>
          <thead>
            <tr>
              <th scope="col">Anahtar</th>
              <th scope="col">English</th>
              <th scope="col">Türkçe</th>
            </tr>
          </thead>
          {shown.map(({ group, rows }) => (
            <tbody key={group}>
              <tr>
                <th scope="rowgroup" colSpan={3} className="doc-messages__group">
                  {group}
                </th>
              </tr>
              {rows.map((row) => (
                <Fragment key={row.key}>
                  <tr>
                    <th scope="row">
                      <code className="doc-code">{row.key}</code>
                    </th>
                    <td lang="en" data-label="English">{row.en}</td>
                    <td lang="tr" data-label="Türkçe">{row.tr}</td>
                  </tr>
                </Fragment>
              ))}
            </tbody>
          ))}
        </table>
      </div>
    </>
  );
}

export function LanguagePage() {
  return (
    <Page
      hero={
        <Hero tone="brand" group="Temeller" title="Dil" icon={TranslateIcon}>
          <p>Kısa, sıcak, dürüst. Sekiz yaşındaki çocuk da anlar.</p>
        </Hero>
      }
    >
      <Section id="ses-tonu" title="Kime nasıl konuşuruz">
        <Table
          title="Cümle sınırları"
          head={['Kime', 'En çok', 'Nasıl', 'Örnek']}
          rows={[
            ['Çocuk', '8 kelime', 'Fiille başlar, ne yapacağını söyler', <span key="e" lang="en">Not yet. Listen once more.</span>],
            ['Ebeveyn', '18 kelime', 'Ne olduğunu ve ne yapabileceğini söyler', <span key="e" lang="en">Deniz finished three lessons this week. Speaking needs a little more time.</span>],
            ['Öğretmen', '22 kelime', 'Sayı ve sonraki adım verir', <span key="e" lang="en">Twelve of eighteen students finished the listening task. Next lesson: numbers.</span>],
          ]}
        />
      </Section>

      <Section id="kurallar" title="Doğru ve yanlış">
        <PageRules
          rules={[
            {
              do: 'Ne yapacağını söylüyor.',
              dont: 'Yanlış olduğunu söylüyor.',
              why: 'Çocuk hatasını zaten görür. İhtiyacı olan sıradaki adımdır.',
              good: (
                <Stack gap="sm">
                  <AnswerOption value="a" label="A cat" status="not-yet" />
                  <Text>Not yet. Listen once more.</Text>
                </Stack>
              ),
              bad: (
                <Stack gap="sm">
                  <AnswerOption value="a" label="A cat" status="not-yet" />
                  <Text>Wrong! You lost this one.</Text>
                </Stack>
              ),
            },
            {
              do: 'Buton ne olacağını yazıyor.',
              dont: 'Buton yalnızca onay istiyor.',
              why: 'Yazı tek başına okununca da anlamlı olmalı. Ekran okuyucu butonları tek tek okur.',
              good: <Button>Pick a city</Button>,
              bad: <Button>OK</Button>,
            },
            {
              do: 'Mesaj nasıl düzeltileceğini söylüyor.',
              dont: 'Mesaj yalnızca hatayı bildiriyor.',
              why: '“Geçersiz” demek kapıyı kapatır. Ne yazılacağı kapıyı açar.',
              good: <AppProvider audience="adult"><TextField label="Class code" status="danger" message="Use six letters or numbers." defaultValue="AB1" /></AppProvider>,
              bad: <AppProvider audience="adult"><TextField label="Class code" status="danger" message="Invalid input." defaultValue="AB1" /></AppProvider>,
            },
          ]}
        />
        <h3 className="doc-h3">Çocuğa söylemediklerimiz</h3>
        <ul className="doc-never" lang="en">
          {['wrong', 'lost', 'fail', 'hurry', 'last chance', 'miss you', 'genius', 'perfect'].map((word) => (
            <li key={word}>{word}</li>
          ))}
        </ul>
        <List items={['Çocuk ekranında en çok bir ünlem olur.', 'Eksik kalan “eksik” diye adlandırılmaz.', 'Çıkarken “Emin misin?” diye sorulmaz.', 'Örnek veri açıkça örnek yazılır. Uydurma yorum ve sayı kullanılmaz.']} />
      </Section>

      <Section id="hazir" title="Hazır metinler" lead="Bileşenlerin içindeki bütün sözler burada. İki dilde de hazırdır, istediğinizi değiştirebilirsiniz.">
        <Messages />
      </Section>

      <Section id="kod" title="Kod">
        <div className="doc-pair">
          <Snippet title="Dili seçin" text={`<AppProvider locale="tr">\n  <App />\n</AppProvider>`} />
          <Snippet title="Bir sözü değiştirin" text={`<AppProvider\n  locale="en"\n  messages={{ common: { retry: 'One more time' } }}\n>`} />
        </div>
        <List
          items={[
            'Soru, şık ve öğretilen kelime İngilizce kalır; onları siz yazarsınız.',
            '`locale` bileşenlerin hazır sözlerini değiştirir, çocuk ekranında da: buton, ileti ve ekran okuyucu metni.',
            'En yakın sağlayıcının dili geçerlidir. Bir ekranda iki dil yan yana durabilir.',
            'İngilizce kelime `lang="en"` ile işaretlenir; ekran okuyucu doğru seslendirir.',
            'Tarih, sayı ve sıralama dile göre biçimlenir. Elle biçimlendirilmez.',
          ].map((text) => plainCode(text))}
        />
      </Section>
    </Page>
  );
}
