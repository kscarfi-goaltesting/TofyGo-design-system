import { useState } from 'react';
import { CloseIcon, ColumnsIcon, ListenIcon } from '@ds/icons';
import { Button, IconButton, TextField } from '@ds/react';
import { useTokenMeta } from '../doc/data.ts';
import { List, PageRules, Table } from '../doc/kit.tsx';
import { Hero, Page, Section } from '../doc/layout.tsx';
import { shapeNames, shapeRule } from '../doc/shape.tsx';
import { Live } from '../doc/story.tsx';
import { Dotted, plainCode } from '../doc/tables.tsx';
import { joined } from '../../../../scripts/lib/joined.ts';

const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const;

export function SizingPage() {
  const tokens = useTokenMeta();
  const [ruler, setRuler] = useState(true);
  const px = (value: unknown) => Number(/^\d+/.exec(String(value))?.[0]);
  const group = (name: string) => tokens.filter((token) => token.layer === 'semantic' && token.id.startsWith(`${name}.`));
  return (
    <Page
      hero={
        <Hero tone="calm" group="Temeller" title="Boşluk ve boyut" icon={ColumnsIcon}>
          <p>Boşluklar 8'in katıdır. Kontrolün kendi içinde 4, 12 ve 20 de olur.</p>
        </Hero>
      }
    >
      <Section id="bosluk" title="Yedi boşluk" panel>
        <ul className="doc-spaces">
          {group('space')
            .sort((a, b) => px(a.value) - px(b.value))
            .map((token) => (
              <li key={token.id}>
                <span className="doc-spaces__gap" aria-hidden="true">
                  <i />
                  <i style={{ marginInlineStart: `${px(token.value)}px` }} />
                </span>
                <strong>{String(token.value)}</strong>
                <Dotted id={token.id} />
                <span>{plainCode(token.description ?? '')}</span>
              </li>
            ))}
        </ul>
      </Section>

      <Section id="kontrol" title="Beş yükseklik" lead="Aynı boydaki bütün kontroller aynı yüksekliktedir. Yan yana konunca çizgi bozulmaz.">
        <Button size="sm" variant="quiet" onPress={() => setRuler((on) => !on)}>
          {ruler ? 'Çizgileri gizle' : 'Çizgileri göster'}
        </Button>
        <Live audience="adult">
          <ul className="doc-heights" data-ruler={ruler || undefined}>
            {sizes.map((size) => (
              <li key={size}>
                <span className="doc-heights__name">
                  <strong>{size}</strong> {px(tokens.find((token) => token.id === `size.control.${size}`)?.value)} px
                </span>
                <span className="doc-heights__row">
                  <Button size={size}>Continue</Button>
                  <Button size={size} variant="secondary" icon={ListenIcon}>
                    Listen
                  </Button>
                  <IconButton size={size} icon={CloseIcon} label="Close" />
                  <TextField size={size} label={`Name, ${size}`} hideLabel placeholder="Name" />
                </span>
              </li>
            ))}
          </ul>
        </Live>
        <List
          items={[
            'Çocuk ekranında ana buton lg (56 px), karşılama ve bitişte xl (64 px).',
            'Yetişkin ekranında buton ve alan md (48 px).',
            'xs (32 px) yalnızca masaüstünde, tablo ve araç çubuğundadır.',
          ]}
        />
      </Section>

      <Section id="dokunma" title="Parmağa yer" lead="Küçük görünen kontrolün dokunma alanı da en az 48 × 48 px'tir. İki alanın arasında en az 8 px kalır.">
        <Live audience="adult">
          <div className="doc-touch">
            {(['xs', 'sm', 'md'] as const).map((size) => (
              <span key={size} className="doc-touch__item">
                <IconButton size={size} icon={CloseIcon} label={`Close, ${size}`} />
                <span>{size}</span>
              </span>
            ))}
          </div>
        </Live>
        <p>{plainCode('`scripts/audit.ts` her hikâyeyi gerçek tarayıcıda açar, görünmeyen payı da sayar ve komşu alanların arasını ölçer. 8 pikselden az kalırsa kapı durur.')}</p>
        <Table title="Bilerek bitişik duranlar" head={['Nerede', 'Neden']} rows={joined.map(({ what, why }) => [what, `${why}.`])} />
      </Section>

      <Section id="kose" title="Köşe" lead="Yuvarlak köşe, yüksekliğin üçte biri kadardır. Büyük parça büyük, içindeki parça küçük köşelidir.">
        <ul className="doc-corners">
          {['control.xs', 'control.sm', 'control.md', 'control.lg', 'control.xl', 'inner', 'card', 'full'].map((name) => {
            const token = tokens.find((entry) => entry.id === `radius.${name}`)!;
            return (
              <li key={name}>
                <span style={{ borderStartStartRadius: `var(${token.css})` }} aria-hidden="true" />
                <strong>{name === 'full' ? 'Tam' : String(token.value)}</strong>
                <Dotted id={token.id} />
              </li>
            );
          })}
        </ul>
        <h3 className="doc-h3">İki biçim</h3>
        <p>{plainCode(shapeRule)}</p>
        <Live audience="adult">
          <ul className="doc-heights">
            {(['rounded', 'pill'] as const).map((shape) => (
              <li key={shape}>
                <span className="doc-heights__name">
                  <strong>{shapeNames[shape]}</strong>
                </span>
                <span className="doc-heights__row">
                  <Button shape={shape}>Continue</Button>
                  <Button shape={shape} variant="secondary" icon={ListenIcon}>
                    Listen
                  </Button>
                  <TextField shape={shape} label="Search" hideLabel placeholder="Search" />
                </span>
              </li>
            ))}
          </ul>
        </Live>
      </Section>

      <Section id="cizgi" title="Çizgi kalınlığı">
        <ul className="doc-lines">
          {group('line-width')
            .sort((a, b) => px(a.value) - px(b.value))
            .map((token) => (
            <li key={token.id}>
              <span style={{ blockSize: `var(${token.css})` }} aria-hidden="true" />
              <strong>{String(token.value)}</strong> <Dotted id={token.id} /> {plainCode(token.description ?? '')}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="kap" title="Ekran değil, kap" lead="Bileşen telefonun ya da masaüstünün genişliğine bakmaz. İçine konduğu kabın genişliğine uyar.">
        <Table
          title="Kırılımlar"
          head={['Ad', 'Kap genişliği', 'Neye benzer']}
          rows={group('breakpoint')
            .sort((a, b) => px(a.value) - px(b.value))
            .map((token) => [<Dotted key="i" id={token.id} />, `${String(token.value)} ve üstü`, token.description ?? ''])}
        />
        <p>Böylece aynı kart, tablette yan yana iki sütunda da telefonda tek sütunda da doğru görünür. Her bileşen sayfasında kabı kenarından tutup daraltabilirsiniz.</p>
        <p>
          Ekranın kendi düzenini <code>useAtLeast('md')</code> sorar: gezinme altta mı, yanda mı. Yan çevrilmiş telefon kısadır, onu <code>useAtLeast('sm', 'height')</code> anlatır.
        </p>
      </Section>

      <Section id="katman" title="Üst üste gelen katmanlar" lead="Sıra tokenla verilir. Kimse 9999 yazmaz.">
        <ol className="doc-layers">
          {group('layer')
            .sort((a, b) => px(b.value) - px(a.value))
            .map((token, index, all) => (
              <li key={token.id} style={{ '--i': index, '--n': all.length } as React.CSSProperties}>
                <Dotted id={token.id} /> <span>{String(token.value)}</span>
              </li>
            ))}
        </ol>
      </Section>

      <Section id="kurallar" title="Doğru ve yanlış">
        <PageRules
          audience="adult"
          rules={[
            {
              do: 'Yan yana duran kontroller aynı boyda.',
              dont: 'Her kontrol başka boyda.',
              why: 'Boy farkı önem farkı gibi okunur. Göz nereye bakacağını şaşırır.',
              good: (
                <div className="doc-inline">
                  <TextField size="md" label="Search" hideLabel placeholder="Search" />
                  <Button size="md">Search</Button>
                </div>
              ),
              bad: (
                <div className="doc-inline">
                  <TextField size="xl" label="Search" hideLabel placeholder="Search" />
                  <Button size="sm">Search</Button>
                </div>
              ),
            },
          ]}
        />
      </Section>
    </Page>
  );
}
