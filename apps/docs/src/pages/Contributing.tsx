import { BlocksIcon } from '@ds/icons';
import { List, Table } from '../doc/kit.tsx';
import { Hero, Page, Section } from '../doc/layout.tsx';
import { Snippet } from '../doc/motion.tsx';
import { plainCode } from '../doc/tables.tsx';

export function ContributingPage() {
  return (
    <Page
      hero={
        <Hero tone="record" title="Katkı" icon={BlocksIcon}>
          <p>Yeni bir ize yer var. Önce var olana bakın, sonra ekleyin.</p>
        </Hero>
      }
    >
      <Section id="once" title="Eklemeden önce üç soru" panel>
        <List
          items={[
            'Var olan bir bileşen bir prop ile bunu yapabilir mi?',
            'En az iki ekranda gerekiyor mu? Tek ekranlık parça uygulamada kalır.',
            'Çocuğun işini kolaylaştırıyor mu, yoksa yalnızca süslüyor mu?',
          ]}
        />
      </Section>

      <Section id="yol" title="Yeni bileşen, yedi adım">
        <ol className="doc-numbered">
          {[
            'Adını, kitlesini ve grubunu `docs/bilesen-matrisi.json` dosyasına yazın.',
            'Prop tipini `packages/core/src/components` içinde bir kez yazın. İki kütüphane de onu okur.',
            'Kendi token dosyasını `packages/tokens/tokens/component` içine açın, `pnpm marka` çalıştırın.',
            'Web ve native kodunu birlikte yazın. Prop adları ve varsayılanlar aynı olur.',
            'Hikâye, belge, doğru ve yanlış örneği ile kopyalanacak kodu `apps/docs/src/components` içine ekleyin.',
            '`node scripts/check.ts BileşenAdı` çalıştırın. Tip, test, erişilebilirlik ve taşma birlikte denetlenir.',
            'Ekran görüntüsünü açıp bakın: açık, koyu, 390 px, 1280 px.',
          ].map((text) => (
            <li key={text}>
              <span>{plainCode(text)}</span>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="komut" title="Komutlar">
        <Table
          title="Depo kökünde"
          head={['Komut', 'Ne yapar']}
          rows={[
            ['pnpm install', 'Depoyu ilk indirince: bağımlılıkları kurar, markanın çıktılarını üretir'],
            ['pnpm storybook', 'Bu siteyi yerelde açar'],
            ['pnpm storybook:native', 'React Native bileşenlerinin tarayıcı önizlemesini açar'],
            ['pnpm marka', 'Marka ya da token değişince: CSS, TypeScript, native ve Figma dosyalarını, çizimleri ve sesleri yeniden üretir'],
            ['pnpm verify', 'Bütün kalite kapılarını koşar. Göndermeden önce yeşil olmalı'],
          ].map(([command, text]) => [<code key="c" className="doc-code">{command}</code>, text])}
        />
      </Section>

      <Section id="gonder" title="Göndermek">
        <Snippet title="Bir bileşen, tek commit" text={'git add packages apps docs\ngit commit -m "Button: yükleniyor durumunda genişlik değişmiyor"'} />
        <List
          items={[
            'Kod, test, hikâye ve belge aynı committe olur.',
            'Yaşanan her hata `docs/build-log.md` dosyasına nedeniyle yazılır.',
            'Kalıcı kararlar `docs/decisions` klasörüne kısa bir kayıtla eklenir.',
          ].map((text) => plainCode(text))}
        />
      </Section>
    </Page>
  );
}
