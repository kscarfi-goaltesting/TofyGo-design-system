// Karttaki altı araç. Her biri kendi işini yapar; tamamı kartın başlığındaki bağlantıdadır.
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { CheckCircleIcon, CheckIcon, NotYetIcon, PlayIcon } from '@ds/icons';
import { createPlayer } from '@ds/player';
import { AnswerOption, AppProvider, Badge, Button, Icon, IconButton, Stamp } from '@ds/react';
import { data, icons } from 'virtual:atolye';
import { useBookTheme } from '../tema.ts';

interface ToolProps {
  /** Telefondaki ve büyük yazıdaki sahne: parçaların küçük boyu gelir, söz ekran okuyucuya kalır. */
  narrow: boolean;
}

const tools: Record<string, (props: ToolProps) => ReactNode> = { ses: Sound, markalar: Brands, tokenlar: TokenChain, harita: BondMap, ikonlar: IconNames, 'koyu-mod': DarkSide };

export function mount(bench: HTMLElement): void {
  for (const stage of bench.querySelectorAll<HTMLElement>('[data-alet]')) {
    const Tool = tools[stage.dataset.alet!];
    if (!Tool) continue;
    createRoot(stage).render(<Stage box={stage} tool={Tool} />);
    // “Storybook’ta deneyin” sözü çekilir, parçanınki gelir.
    for (const words of stage.parentElement!.querySelectorAll<HTMLElement>(':scope > p')) words.hidden = !words.hidden;
  }
}

/** Sınır yazıyla büyür: %200 yazıda geniş sahne de dar sayılır. */
const isNarrow = (box: HTMLElement) => box.clientWidth < 21 * parseFloat(getComputedStyle(document.documentElement).fontSize); // token-dışı: `kartlar.css` içindeki sınır

function Stage({ box, tool: Tool }: { box: HTMLElement; tool: (props: ToolProps) => ReactNode }) {
  const [narrow, setNarrow] = useState(() => isNarrow(box));
  useEffect(() => {
    const eye = new ResizeObserver(() => setNarrow(isNarrow(box)));
    eye.observe(box);
    return () => eye.disconnect();
  }, [box]);
  return <Tool narrow={narrow} />;
}
function Room({ className, children }: { className: string; children: ReactNode }) {
  return (
    <AppProvider theme={useBookTheme()} audience="child" locale="tr" className={className}>
      {children}
    </AppProvider>
  );
}

/** Ses ve titreşim yalnızca bu kartın oynatıcısındandır; ilk basışta açılır ve iner. */
function Sound({ narrow }: ToolProps) {
  const [player] = useState(() => createPlayer());
  const [pressed, setPressed] = useState(0);
  const press = async () => {
    player.settings.set({ effects: true, haptics: true });
    await player.load('stamp');
    setPressed((count) => count + 1);
  };
  return (
    <Room className="alet__ses">
      <AppProvider player={player}>
        <IconButton icon={PlayIcon} label="Damganın sesini oynat" variant="primary" size={narrow ? 'md' : 'xl'} onPress={() => void press()} />
        <span className="alet__damga">
          <Stamp key={pressed} city="istanbul" size={narrow ? 'md' : 'lg'} animated={pressed > 0} decorative />
        </span>
      </AppProvider>
    </Room>
  );
}

const loaded = new Map<string, Promise<void>>();
/** Markanın dosyası ilk basışta iner. İnmezse kart önceki markada kalır. */
const styleOf = (href: string) => {
  if (!loaded.has(href))
    loaded.set(
      href,
      new Promise((done, fail) => {
        const link = Object.assign(document.createElement('link'), { rel: 'stylesheet', href: new URL(href, import.meta.url).href });
        link.addEventListener('load', () => done());
        link.addEventListener('error', () => {
          loaded.delete(href);
          fail(new Error(href));
        });
        document.head.append(link);
      }),
    );
  return loaded.get(href)!;
};
/** Bileşen aynı kalır, altındaki token dosyası değişir. */
function Brands({ narrow }: ToolProps) {
  const { brands } = data;
  const [at, setAt] = useState(0);
  const { id, name } = brands[at]!;
  const next = async () => {
    const turn = (at + 1) % brands.length;
    const { style } = brands[turn]!;
    if (style) await styleOf(style);
    setAt(turn);
  };
  return (
    <div className="alet__oda" data-marka={id}>
      <Room className="alet__marka">
        <span lang="en">
          <Button size={narrow ? 'md' : 'lg'} onPress={() => void next().catch(() => {})}>
            Next
          </Button>
        </span>
        <p aria-live="polite">
          <strong>{name}</strong>
          <span>{at === 0 ? 'Bu kitabın markası' : 'Deneme markası'}</span>
        </p>
      </Room>
    </div>
  );
}

/** Renk, token, bileşen. Rengin değeri ekrandan okunur, listeden değil: tema değişince o da değişir. */
function TokenChain({ narrow }: ToolProps) {
  const { chains } = data;
  const [at, setAt] = useState(0);
  const { token, shown, count } = chains[at]!;
  const theme = useBookTheme();
  const swatch = useRef<HTMLSpanElement>(null);
  const first = useRef<HTMLButtonElement>(null);
  const [value, setValue] = useState('');
  const variable = `--ds-${token.replaceAll('.', '-')}`;
  useLayoutEffect(() => setValue(getComputedStyle(swatch.current!).getPropertyValue(variable).trim()), [variable, theme]);
  const next = () => {
    // Karttaki buton yerini rozete bırakır: odak boşa düşmesin diye renge geçer.
    first.current!.focus({ preventScroll: true });
    setAt((now) => (now + 1) % chains.length);
  };
  const waits = token.includes('not-yet');
  return (
    <Room className="alet__token">
      <ol className="alet__zincir">
        <li>
          <button ref={first} type="button" aria-label={`${value}. Sıradaki renge geç`} onClick={next}>
            <span ref={swatch} style={{ backgroundColor: `var(${variable})` }} />
            <code>{value}</code>
          </button>
        </li>
        <li>
          <code>
            {token.split('.').flatMap((part, index) => (index === 0 ? [part] : ['.', <wbr key={part} />, part]))}
          </code>
        </li>
        <li lang="en">
          {shown === 'Button' ? (
            <Button size="md" onPress={next}>
              Next
            </Button>
          ) : (
            <Badge tone={waits ? 'not-yet' : 'correct'} icon={narrow ? undefined : waits ? NotYetIcon : CheckIcon}>
              {waits ? 'Not yet' : 'Yes'}
            </Badge>
          )}
        </li>
      </ol>
      <p aria-live="polite">{count} bileşen bu rengi okur.</p>
    </Room>
  );
}

/** Bir bileşen, kurulduğu parçalar ve onu kullananlar. Ada basınca o ortaya geçer. */
function BondMap() {
  const [[name, before], setWay] = useState<[string, string]>(['Button', '']);
  const { parts, users, count } = data.map[name]!;
  // Telefona tek komşu sığar: geldiği ad değil, sıradaki. Böylece yol iki ad arasında gidip gelmez.
  const single = [...users, ...parts].find((one) => one !== before) ?? before;
  const middle = useRef<HTMLElement>(null);
  // Basılan ad yerinden kalkar: odak boşa düşmesin diye ortadaki ada geçer.
  useLayoutEffect(() => {
    if (before) middle.current!.focus({ preventScroll: true });
  }, [name, before]);
  const side = (names: string[], place: string, label: string) =>
    names.length > 0 && (
      <ul className={`alet__liste ${place}`} aria-label={label}>
        {names.map((one) => (
          <li key={one} data-tek={one === single || undefined}>
            <button type="button" onClick={() => setWay([one, name])}>
              {one}
            </button>
          </li>
        ))}
      </ul>
    );
  return (
    <Room className="alet__harita">
      <div key={name} className="alet__baglar">
        {side(parts, 'alet__sol', `${name} bunlarla kurulu`)}
        <strong ref={middle} tabIndex={-1}>
          {name}
        </strong>
        {side(users, 'alet__sag', `${name} bunların içinde`)}
      </div>
      <p aria-live="polite">{count > 0 ? `${name} ${count} bileşenin içinde.` : `${name} başka bileşenin içinde değil.`}</p>
    </Room>
  );
}

/** Basılan ikon iki saniye onay işaretine döner: telefonda söz için yer yoktur. */
function IconNames() {
  const [copied, setCopied] = useState<string>();
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const copy = async (name: string) => {
    await navigator.clipboard.writeText(name);
    setCopied(name);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(undefined), 2000);
  };
  const names = Object.keys(icons);
  return (
    <Room className="alet__ikonlar">
      <ul className="alet__liste">
        {names.map((name) => (
          <li key={name}>
            <button type="button" aria-label={`${name} adını kopyala`} onClick={() => void copy(name)}>
              <Icon icon={copied === name ? CheckCircleIcon : icons[name]!} size="md" />
            </button>
          </li>
        ))}
      </ul>
      <p aria-live="polite">{copied ? `${copied} kopyalandı.` : `${data.iconCount} ikondan ${names.length} tanesi.`}</p>
    </Room>
  );
}

/** Aynı parça iki temada üst üste. Çizgi sürüklenince ikisinin arası değişir. */
function DarkSide({ narrow }: ToolProps) {
  const [at, setAt] = useState(50);
  const room = <div className="alet__oda">{narrow ? <Button size="lg">Next</Button> : <AnswerOption layout="grid" size="lg" value="umbrella" label="umbrella" word="umbrella" />}</div>;
  return (
    <Room className="alet__koyu">
      <div style={{ '--at': `${at}%` } as CSSProperties}>
        <div className="alet__gunduz" inert lang="en">
          <AppProvider theme="light">{room}</AppProvider>
        </div>
        <div className="alet__gece" inert lang="en">
          <AppProvider theme="dark">{room}</AppProvider>
        </div>
        <input type="range" min={0} max={100} value={at} aria-label="Koyu temanın kapladığı alan" aria-valuetext={`%${100 - at}`} onChange={({ currentTarget }) => setAt(Number(currentTarget.value))} />
        <span className="alet__cizgi" aria-hidden="true" />
      </div>
    </Room>
  );
}
