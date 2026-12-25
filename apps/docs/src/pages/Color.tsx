import { Fragment, useMemo, useState } from 'react';
import { CheckCircleIcon, CloseCircleIcon, ListenIcon } from '@ds/icons';
import { AnswerOption, Button, Icon, Select, Stack, Surface, Text, TextField } from '@ds/react';
import { useTokenMeta, type TokenMeta } from '../doc/data.ts';
import { CopyTile, List, PageRules, Table } from '../doc/kit.tsx';
import { plainCode } from '../doc/tables.tsx';
import { Hero, Page, Section } from '../doc/layout.tsx';
import { useDocGlobals } from '../doc/scope.tsx';
import { Live } from '../doc/story.tsx';
import { visionModes } from '../doc/vision.tsx';

const families = [
  { id: 'brand', name: 'Passport', text: 'Markanın kendisi. Ana buton, seçili olan, bağlantı.' },
  { id: 'ink', name: 'Night Train', text: 'Bütün yazı ve koyu zemin. Siyahın yerine geçer.' },
  { id: 'soft', name: 'Dusk', text: 'İkincil yüzey, kenar ve boş kalan yol.' },
  { id: 'accent', name: 'Street Light', text: 'Tek vurgu. Ekranda en fazla bir alan.' },
  { id: 'green', name: 'City Park', text: 'Doğru cevap ve biten iş.' },
  { id: 'play', name: 'Reef', text: 'Küçük sıcak dokunuş. Hata rengi değildir.' },
  { id: 'red', name: 'Kırmızı', text: 'Silme ve hata. Yalnızca yetişkin ekranında.' },
  { id: 'record', name: 'Paper', text: 'Damganın ve pasaportun kâğıdı.' },
  { id: 'page', name: 'Morning', text: 'Her ekranın sessiz zemini.' },
];
const roles = [
  { id: 'primary', name: 'Ana', use: 'Ekrandaki tek ana iş', on: 'text.on-primary' },
  { id: 'secondary', name: 'İkincil', use: 'Ana işin yanındaki yol', on: 'text.on-secondary' },
  { id: 'neutral', name: 'Nötr', use: 'Kapat, geri, sayaç', on: 'text.on-neutral' },
  { id: 'accent', name: 'Vurgu', use: 'Koyu yüzeyde tek çağrı', on: 'text.on-accent' },
  { id: 'correct', name: 'Doğru', use: 'Doğru cevap, biten iş', on: 'text.on-correct' },
  { id: 'not-yet', name: 'Henüz değil', use: 'Çocuğun yanlış cevabı', on: 'text.on-not-yet' },
  { id: 'info', name: 'Bilgi', use: 'Not ve ipucu', on: 'text.on-info' },
  { id: 'danger', name: 'Tehlike', use: 'Silme ve hata, yalnızca yetişkin', on: 'text.on-danger' },
  { id: 'inverse', name: 'Ters', use: 'Açık ekranda koyu parça', on: 'text.on-inverse' },
];
/** Yoğunluklar: rolün aynı renginin güçlüsü ve sakini. */
const doses = [
  { id: 'default', name: 'Kendisi', use: 'Buton, işaret, dolu alan' },
  { id: 'pressed', name: 'Basılı', use: 'Parmağın altındaki buton' },
  { id: 'strong', name: 'Güçlü', use: 'Küçük dolu işaret' },
  { id: 'subtle', name: 'Sakin', use: 'Yazının arkasındaki geniş zemin' },
  { id: 'subtlest', name: 'En sakin', use: 'Kutunun ya da şeridin zemini' },
];
/** Eksik yoğunluğun nedeni. Hangisinin eksik olduğu token'lardan okunur, burada yazılmaz. */
const missing: Record<string, string> = {
  primary: 'Eksiği yok. Markanın rengi olduğu için her yerde durur.',
  secondary: 'Kendisi zaten sakindir. Daha açığı zemine, daha koyusu ana butona karışır.',
  neutral: 'Sakin zemin gerekirse `surface.sunken` kullanılır, ikinci bir gri lila açılmaz.',
  accent: 'Ekranda tek ve dolu durur. Sakin bir sarı “henüz değil” gibi okunur.',
  correct: 'Sonuçtur, buton değildir: basılmaz.',
  'not-yet': 'Sonuçtur, buton değildir: basılmaz.',
  info: 'Sakin bir nottur. Güçlenirse doğru cevapla yarışır.',
  danger: 'Kendisi en güçlü tondur, bir üstü yoktur.',
  inverse: 'Açık ekrandaki tek koyu parçadır. Basılmaz, sakinleşince ters olmaz.',
};
const variable = (id: string) => `var(--ds-${id.replaceAll('.', '-')})`;

/** WCAG 2.2 kontrast oranı. */
function contrast(a: string, b: string): number {
  const light = (hex: string) => {
    const [r, g, blue] = [1, 3, 5].map((at) => {
      const c = parseInt(hex.slice(at, at + 2), 16) / 255;
      return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    }) as [number, number, number];
    return 0.2126 * r + 0.7152 * g + 0.0722 * blue;
  };
  const [x, y] = [light(a), light(b)].sort((m, n) => n - m) as [number, number];
  return (x + 0.05) / (y + 0.05);
}
const modeNames: Record<string, string> = { light: 'Açık', dark: 'Koyu', 'light-high': 'Açık, yüksek kontrast', 'dark-high': 'Koyu, yüksek kontrast' };
const valueIn = (token: TokenMeta, mode: string) => (typeof token.value === 'string' ? token.value : (token.value[mode] ?? ''));

function Checker({ tokens }: { tokens: TokenMeta[] }) {
  const colors = useMemo(() => tokens.filter((token) => token.layer === 'semantic' && token.type === 'color' && !['scrim'].includes(token.id)), [tokens]);
  const [fg, setFg] = useState('text.default');
  const [bg, setBg] = useState('surface.canvas');
  const front = colors.find((token) => token.id === fg)!;
  const back = colors.find((token) => token.id === bg)!;
  const names = (test: RegExp) => colors.filter((token) => test.test(token.id)).map((token) => ({ value: token.id, label: token.id }));
  return (
    <div className="doc-checker">
      <div className="doc-play__props">
        <Select label="Yazı ya da ikon" size="sm" value={fg} onChange={setFg} options={names(/^(text|icon|border)\./)} />
        <Select label="Zemin" size="sm" value={bg} onChange={setBg} options={names(/^(surface|fill|tone)\./)} />
      </div>
      <div className="doc-checker__modes">
        {Object.entries(modeNames).map(([mode, name]) => {
          const ink = valueIn(front, mode);
          const ground = valueIn(back, mode);
          const ratio = contrast(ink, ground);
          return (
            <figure key={mode} className="doc-checker__mode" style={{ backgroundColor: ground, color: ink }}>
              <p className="doc-checker__sample" aria-hidden="true">
                Aa
              </p>
              <figcaption className="doc-checker__result">
                <strong>{ratio.toFixed(2)} : 1</strong>
                <span>{name}</span>
                <span className="doc-checker__pass">
                  <Icon icon={ratio >= 4.5 ? CheckCircleIcon : CloseCircleIcon} />
                  {ratio >= 4.5 ? 'Yazı için yeter' : ratio >= 3 ? 'Yalnızca ikon, kenar ve büyük yazı' : 'Yetmez'}
                </span>
              </figcaption>
            </figure>
          );
        })}
      </div>
    </div>
  );
}

const sample = (
  <Stack gap="xs">
    <AnswerOption value="c" label="A cat" status="selected" />
    <AnswerOption value="a" label="A dog" status="correct" />
    <AnswerOption value="b" label="A bird" status="not-yet" />
  </Stack>
);

export function ColorPage() {
  const tokens = useTokenMeta();
  const { theme } = useDocGlobals();
  const value = (id: string) => tokens.find((token) => token.id === id)?.value as string;
  const raw = (family: string) => tokens.filter((token) => token.id.startsWith(`ref.${family}.`));
  return (
    <Page
      hero={
        <Hero tone="brand" group="Temeller" title="Renk">
          <p>Bir ekranda tek renk konuşur, ötekiler susar.</p>
        </Hero>
      }
    >
      <Section id="aile" title="Marka renkleri" lead="Bir renge dokunun, değeri kopyalansın. Bileşen bu değerleri doğrudan okumaz; rolünü okur.">
        <div className="doc-palette">
          {families.map((family) => (
            <article key={family.id} className="doc-palette__family">
              <div className="doc-palette__band">
                {raw(family.id).map((token) => {
                  const hex = token.value as string;
                  return (
                    <CopyTile key={token.id} text={hex} label={`${token.id}, ${hex}`} className="doc-palette__color">
                      <span style={{ backgroundColor: hex }} />
                      <span className="doc-palette__ink">
                        <span>{token.id.split('.').at(-1)}</span>
                        <span>{hex}</span>
                      </span>
                    </CopyTile>
                  );
                })}
              </div>
              <h3 className="doc-h4">{family.name}</h3>
              <p>{family.text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section id="rol" title="Dokuz rol" lead="Bileşene renk adı değil iş verilir. Rol, açık ve koyu temada doğru rengi kendi bulur.">
        <div className="doc-pair">
          {(['light', 'dark'] as const).map((mode) => (
            <Live key={mode} theme={mode}>
              <ul className="doc-roles">
                {roles.map((role) => (
                  <li key={role.id} style={{ backgroundColor: variable(`fill.${role.id}.default`), color: variable(role.on) }}>
                    <strong>{role.name}</strong>
                    <span>{role.use}</span>
                    <code>{role.id}</code>
                  </li>
                ))}
              </ul>
            </Live>
          ))}
        </div>
      </Section>

      <Section id="yogunluk" title="Rolün yoğunlukları" lead="Bir rolün rengi en fazla beş yoğunlukta gelir. İşi olmayan yoğunluk açılmaz.">
        <div className="doc-doses">
          <Table
            title="Hangi rolde hangisi var"
            head={['Rol', ...doses.map((dose) => dose.name), 'Olmayan neden yok']}
            rows={roles.map((role) => [
              <Fragment key="r">
                <strong>{role.name}</strong> <code className="doc-code">{role.id}</code>
              </Fragment>,
              ...doses.map((dose) =>
                value(`fill.${role.id}.${dose.id}`) ? <span key={dose.id} className="doc-dose" role="img" aria-label="Var" style={{ backgroundColor: variable(`fill.${role.id}.${dose.id}`) }} /> : <span key={dose.id} className="doc-dose__none">yok</span>,
              ),
              plainCode(missing[role.id]!),
            ])}
          />
        </div>
        <p>{plainCode('Adı `fill.primary.subtle` diye okunur: önce rol, sonra yoğunluk.')}</p>
        <List items={doses.map((dose) => plainCode(`${dose.name} (\`${dose.id}\`): ${dose.use}.`))} />
      </Section>

      <Section id="denetim" title="Canlı kontrast denetimi" lead="İki token seçin. Dört modun sonucu birlikte görünür. Yazı için en az 4,5, ikon ve kenar için en az 3 gerekir.">
        <Checker tokens={tokens} />
        <p>
          Aynı hesap her derlemede bütün çiftlerde yapılır. Bir çift bile sınırın altına düşerse derleme durur; renk sessizce değişmez.
        </p>
      </Section>

      <Section id="gorme" title="Renk görmeden de anlaşılır" lead="Aynı üç şık, beş farklı gözle. Biçim, ikon ve kelime renk olmadan da ne olduğunu söyler.">
        <div className="doc-vision">
          {visionModes.map(({ value, title }) => (
            <figure key={value} className="doc-vision__view">
              <div data-vision={value}>
                <Live theme={theme} audience="child">
                  {sample}
                </Live>
              </div>
              <figcaption>{title}</figcaption>
            </figure>
          ))}
        </div>
        <p>Üstteki araç çubuğunda “Renk görüşü” seçilirse bütün Storybook böyle görünür.</p>
      </Section>

      <Section id="kurallar" title="Doğru ve yanlış">
        <PageRules
          rules={[
            {
              do: 'Bir ekranda tek ana buton ve tek vurgu var.',
              dont: 'Üç dolu buton aynı anda sesleniyor.',
              why: 'Göz tek yere gider. Çocuk ne yapacağını iki saniyede görür.',
              good: (
                <Stack gap="sm">
                  <Button variant="secondary" icon={ListenIcon}>
                    Listen
                  </Button>
                  <Button>Continue</Button>
                </Stack>
              ),
              bad: (
                <Stack gap="sm">
                  <Button icon={ListenIcon}>Listen</Button>
                  <Button>Skip</Button>
                  <Button>Continue</Button>
                </Stack>
              ),
            },
            {
              do: 'Yanlış cevap sarı, dönen ok ve cümleyle anlatılıyor.',
              dont: 'Yalnızca renk değişiyor, neden belli değil.',
              why: 'Kırmızı çocuğa ceza gibi okunur, tek başına renk de herkese ulaşmaz.',
              good: <TextField label="The word you hear" status="not-yet" message="Not yet. One letter is missing." defaultValue="brige" />,
              bad: (
                <div className="doc-bad-field">
                  <TextField label="The word you hear" defaultValue="brige" />
                </div>
              ),
            },
            {
              do: 'Sarı zeminde koyu mor yazı.',
              dont: 'Sarı zeminde beyaz yazı.',
              why: 'Beyaz yazı sarıda 1,4 : 1 kalır. Okumak için 4,5 gerekir.',
              good: (
                <Surface tone="accent" rounded>
                  <Text size="question">Press your stamp</Text>
                </Surface>
              ),
              bad: (
                <Surface tone="accent" rounded>
                  <span className="doc-bad-white">Press your stamp</span>
                </Surface>
              ),
            },
          ]}
        />
      </Section>

      <Section id="sinirlar" title="Hiç yapmadıklarımız">
        <List
          items={[
            'Gradyan, gölge, parlama ve cam efekti yok. Yükseklik yalnızca zemin rengiyle anlatılır.',
            'Çocuk ekranında kırmızı yok: yanlış cevap `not-yet` rolüdür. Kırmızı `danger`, yetişkinin silme işi ve hatası içindir.',
            'Beyaz yazı yalnızca Passport ve Night Train üstünde durur.',
            'Tofy’nin kahverengisi arayüzde kullanılmaz.',
            'Kodda renk değeri yazılmaz. Token yoksa önce token açılır.',
          ].map((text) => plainCode(text))}
        />
      </Section>

      <Section id="kullanim" title="Kodda nasıl okunur">
        <Table
          title="Aynı renk, iki platform"
          head={['İş', 'Web', 'React Native']}
          rows={[
            ['Metin', <code key="w" className="doc-code">color: var(--ds-text-default)</code>, <code key="n" className="doc-code">color: t.text.default</code>],
            ['Kart zemini', <code key="w" className="doc-code">background: var(--ds-surface-raised)</code>, <code key="n" className="doc-code">backgroundColor: t.surface.raised</code>],
            ['Doğru kenarı', <code key="w" className="doc-code">border-color: var(--ds-border-correct)</code>, <code key="n" className="doc-code">borderColor: t.border.correct</code>],
          ]}
        />
        <p>{plainCode('Bir rengi değiştirmek için `packages/tokens/tokens` içindeki değeri değiştirin. İki platform birlikte değişir.')}</p>
      </Section>
    </Page>
  );
}
