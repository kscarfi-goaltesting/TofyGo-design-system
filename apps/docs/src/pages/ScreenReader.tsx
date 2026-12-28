import { enMessages, trMessages } from '@ds/core';
import { AccessibilityIcon } from '@ds/icons';
import { List, Table } from '../doc/kit.tsx';
import { DocLink, Hero, Page, Section } from '../doc/layout.tsx';
import { gestures, resultText, sayEnglish, sayTurkish, subjects } from './screen-reader.ts';

const slug = (title: string) => title.toLocaleLowerCase('en').replaceAll('ı', 'i').replaceAll('ş', 's').replaceAll(' ', '-');

export function ScreenReaderPage() {
  const steps = subjects.flatMap((subject) => subject.steps);
  const tried = steps.flatMap(({ ios, android }) => [ios, android]).filter((result) => result !== 'Denenmedi').length;
  return (
    <Page
      hero={
        <Hero tone="success" group="Temeller" title="Ekran okuyucu denetimi" icon={AccessibilityIcon}>
          <p>VoiceOver ve TalkBack ile elle bakılacak liste: ne yapılır, ne duyulur.</p>
        </Hero>
      }
    >
      <Section panel id="nasil" title="Nasıl denenir" lead={`${steps.length} adımın iki telefondaki ${steps.length * 2} sonucundan ${tried} tanesi yazıldı.`}>
        <List
          items={[
            'Gerçek telefonda deneyin. Simülatör sesi ve titreşimi tam vermez.',
            'Telefonun dilini ve araç çubuğundaki “Dil” ayarını bir kez İngilizce, bir kez Türkçe yapın.',
            'Örneklerin kendi yazısı iki dilde de İngilizce kalır. Değişen, hazır sözler ve rol adlarıdır.',
            'Gözünüzü kapatın. Yalnızca duyduğunuzla ilerleyin.',
            'Rol adını telefon söyler. Sözcük farklı olabilir, anlamı aynı olmalı.',
            'Sonucu cihazın adı ve günüyle yazın. Denenmeyen satır “Denenmedi” kalır.',
          ]}
        />
        <Table title="Hareketler" head={['Listedeki adı', 'VoiceOver', 'TalkBack', 'Ne yapar']} rows={gestures.map(({ name, ios, android, does }) => [name, ios, android, does])} />
      </Section>

      {subjects.map(({ title, page, start, steps: rows }) => (
        <Section key={title} id={slug(title)} title={title} lead={start}>
          <div className="doc-check">
            <Table
              title={`${title}: beklenen okuma`}
              head={['Hareket', 'Beklenen okuma', 'iOS', 'Android']}
              rows={rows.map(({ does, hears, ios, android }) => [
                does,
                <dl key="h" className="doc-check__says">
                  <div>
                    <dt>EN</dt>
                    <dd lang="en">{hears(enMessages, sayEnglish)}</dd>
                  </div>
                  <div>
                    <dt>TR</dt>
                    <dd lang="tr">{hears(trMessages, sayTurkish)}</dd>
                  </div>
                </dl>,
                resultText(ios),
                resultText(android),
              ])}
            />
          </div>
          <p>
            <DocLink to={page}>{title === 'Soru akışı' ? 'Soru ekranını aç' : `${title} sayfasını aç`}</DocLink>
          </p>
        </Section>
      ))}
    </Page>
  );
}
