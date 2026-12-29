import { brand } from '@ds/brand';
import { iconMeta } from '@ds/icons/meta';
import manifest from '@ds/motion/manifest.json';
import { repository, site, version } from '../../../../docs/yayin.json';
import { ArrowRightIcon } from '@ds/icons';
import { Icon, Surface, CharacterStage } from '@ds/react';
import { kebab, rows, useTokenMeta } from '../doc/data.ts';
import { Facts, List } from '../doc/kit.tsx';
import { DocLink, Hero, Page, Section } from '../doc/layout.tsx';
import { Snippet } from '../doc/motion.tsx';
import { groupTones } from '../doc/page.tsx';
import { FirstScreen } from '../doc/first-screen.tsx';
import { bookRoot } from '../doc/urls.ts';
import metro from '../doc/first-screen/metro.config.cjs?raw';
import nativeRoot from '../doc/first-screen/native-root.tsx?highlight';
import webRoot from '../doc/first-screen/web-root.tsx?highlight';

const from = (...names: string[]) => names.map((name) => `${repository}/releases/download/v${version}/${brand.scope.slice(1)}-${name}-${version}.tgz`).join(' \\\n  ');
/** Paketler bir kayıt deposunda değil, GitHub sürüm sayfasında durur. `scripts/install-test.ts` bu yolu dener. */
const install = {
  web: `npm install ${from('react', 'icons', 'art')}`,
  native: `npm install ${from('react-native', 'icons', 'art', 'motion')}\nnpx expo install expo-font lottie-react-native react-native-gesture-handler \\\n  react-native-keyboard-controller react-native-reanimated react-native-safe-area-context \\\n  react-native-svg react-native-worklets`,
};

const paths = [
  {
    title: 'Tasarımcı',
    text: 'Rengi, yazıyı ve Tofy’yi tanıyın. Sonra doğru ve yanlış örneklere bakın.',
    links: [
      { to: 'temel-ilkeler--belge', label: 'İlkeler' },
      { to: 'temel-renk--belge', label: 'Renk' },
      { to: 'temel-hareket--belge', label: 'Hareket' },
    ],
  },
  {
    title: 'Geliştirici',
    text: 'Kurun, ilk ekranı kopyalayın, bileşen sayfalarından ilerleyin.',
    links: [
      { to: 'temel-tokenlar--belge', label: 'Tokenlar' },
      { to: 'button--belge', label: 'Button' },
      { to: 'ekranlar-soru--belge', label: 'Hazır soru ekranı' },
    ],
  },
  {
    title: 'İçerik ve ürün',
    text: 'Çocuğa nasıl konuştuğumuzu ve neyi hiç yapmadığımızı okuyun.',
    links: [
      { to: 'temel-dil--belge', label: 'Dil' },
      { to: 'temel-ilkeler--belge', label: 'İlkeler' },
      { to: 'temel-erisilebilirlik--belge', label: 'Erişilebilirlik' },
    ],
  },
];

export function StartPage() {
  const tokens = useTokenMeta();
  const groups = [...new Set(rows.map((row) => row.group))];
  return (
    <Page
      hero={
        <Hero
          tone="calm"
          title="TofyGo Design System"
          aside={
            <div className="doc-hero__bear">
              <CharacterStage motion="hello" size="lg" grounded />
            </div>
          }
        >
          <p>Sekiz yaş ve üstü çocukların İngilizce yolculuğu için tek tasarım dili. React ve React Native için aynı bileşenler.</p>
          <p>
            Burada bileşeni canlı dener, kodunu kopyalarsınız. Ne zaman ve nasıl kullanıldığını{' '}
            <a className="doc-link" href={bookRoot(location.pathname, site)} target="_top">
              kitapta
            </a>{' '}
            okursunuz.
          </p>
        </Hero>
      }
    >
      <Section id="sayi" title="İçinde ne var" panel>
        <Facts
          items={[
            { value: rows.length, label: 'bileşen' },
            { value: tokens.length, label: 'token' },
            { value: iconMeta.length, label: 'ikon' },
            { value: manifest.motions.length, label: 'hareket' },
          ]}
        />
      </Section>

      <Section id="yol" title="Siz kimsiniz?">
        <ul className="doc-paths">
          {paths.map((path, index) => (
            <li key={path.title}>
              <Surface tone={(['notice', 'success', 'play'] as const)[index]!} rounded>
                <div className="doc-paths__card">
                  <h3 className="doc-h3">{path.title}</h3>
                  <p>{path.text}</p>
                  <ul>
                    {path.links.map(({ to, label }) => (
                      <li key={to}>
                        <Icon icon={ArrowRightIcon} tone="inherit" /> <DocLink to={to}>{label}</DocLink>
                      </li>
                    ))}
                  </ul>
                </div>
              </Surface>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="ilk" title="İlk ekran, üç adım">
        <ol className="doc-steplist">
          <li>
            <h3 className="doc-h3">Kurun</h3>
            <div className="doc-stacked">
              <Snippet title="React" text={install.web} />
              <Snippet title="React Native" text={install.native} />
            </div>
            <Snippet title="React Native, metro.config.js" text={metro} />
            <p>Paketler GitHub’dan iner, hesap gerekmez. pnpm kullanıyorsanız <code>pnpm-workspace.yaml</code> dosyasına <code>blockExoticSubdeps: false</code> ekleyin.</p>
          </li>
          <li>
            <h3 className="doc-h3">Sağlayıcıyı bir kez koyun</h3>
            <div className="doc-pair">
              <Snippet title="React" text={webRoot.text} />
              <Snippet title="React Native" text={nativeRoot.text} />
            </div>
            <p>Telefonda kök iki şey daha ister. <code>SafeAreaProvider</code> olmadan çentik payı sıfır sayılır. Fontlar yüklenmeden çizilen yazı yanlış ölçülür.</p>
          </li>
          <li>
            <h3 className="doc-h3">Soru ekranını kopyalayın</h3>
            <FirstScreen />
          </li>
        </ol>
      </Section>

      <Section id="bilesenler" title="Bileşenler">
        <div className="doc-index">
          {groups.map((group) => (
            <Surface key={group} tone={groupTones[group] ?? 'record'} rounded padding="md">
              <h3 className="doc-h4">{group}</h3>
              <ul>
                {rows
                  .filter((row) => row.group === group)
                  .map((row) => (
                    <li key={row.name}>
                      <DocLink to={`${kebab(row.name)}--belge`}>{row.name}</DocLink>
                    </li>
                  ))}
              </ul>
            </Surface>
          ))}
        </div>
      </Section>

      <Section id="yardim" title="Bu sayfaları nasıl kullanırsınız">
        <List
          items={[
            'Üstteki araç çubuğu temayı, kitleyi, yazı boyunu ve renk görüşünü bütün örneklerde birlikte değiştirir.',
            'Her bileşen sayfasında örneği kenarından tutup daraltabilirsiniz.',
            'Kod kutusundan kopyaladığınız örnek olduğu gibi çalışır. Hepsi her derlemede denenir.',
            'Aradığınızı soldaki kutuya yazın. Kısayol: Ctrl K ya da ⌘ K.',
          ]}
        />
      </Section>
    </Page>
  );
}
