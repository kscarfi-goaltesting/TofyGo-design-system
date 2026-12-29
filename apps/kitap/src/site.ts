// Sitenin bütün betiği. Olmadığında sayfa yine okunur; burada yalnızca kolaylıklar durur.
import { componentsFor, fits, flat, type Index } from './ara.ts';
import { linesFor, type Line } from './satir.ts';

const root = document.documentElement;
const base = document.querySelector<HTMLScriptElement>('script[data-kok]')!.dataset.kok!;
const all = <Type extends Element = HTMLElement>(selector: string, from: ParentNode = document) => [...from.querySelectorAll<Type>(selector)];
const one = <Type extends Element = HTMLElement>(selector: string, from: ParentNode = document) => from.querySelector<Type>(selector);
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const night = matchMedia('(prefers-color-scheme: dark)');
const remember = (name: string, value: string) => {
  try {
    localStorage.setItem(name, value);
  } catch {
    // Gizli pencerede kayıt kapalı olabilir; seçim bu sayfada yine çalışır.
  }
};
/** Pencere açıkken onun dışı okunmaz: söz ikisine de yazılır, görüneni okunur. */
const say = (text: string) => {
  for (const place of all('[data-soz]')) place.textContent = text;
};

// Yumuşak geçiş yalnızca kitabın sayfaları arasındadır. Storybook'a giderken bırakılır: karşılığı olmayan geçişi tarayıcı orada hata diye yazar.
addEventListener('pageswap', ({ viewTransition, activation }) => {
  if (!viewTransition || !/\/(storybook|native|oneriler)\//.test(activation?.entry.url ?? '')) return;
  viewTransition.ready.catch(() => {});
  viewTransition.skipTransition();
});

// ─── Tema ──────────────────────────────────────────────────────────
const themes = ['auto', 'light', 'dark'];
const themeNames: Record<string, string> = { auto: 'cihazla aynı', light: 'açık', dark: 'koyu' };
const themeButton = one('[data-tema]');
const isDark = () => root.dataset.theme === 'dark' || (root.dataset.theme !== 'light' && night.matches);
const nameTheme = () => themeButton?.setAttribute('aria-label', `Tema: ${themeNames[root.dataset.theme!] ?? ''}`);
nameTheme();
themeButton?.addEventListener('click', () => {
  root.dataset.theme = themes[(themes.indexOf(root.dataset.theme!) + 1) % 3]!;
  remember('tofygoTema', root.dataset.theme);
  nameTheme();
  say(`Tema: ${themeNames[root.dataset.theme]}`);
  retheme();
});
night.addEventListener('change', () => retheme());

// ─── Canlı örnek ───────────────────────────────────────────────────
/** Takvim, uzun liste ve onay penceresi bu boyda kesilmeden durur. */
const layerRoom = 520;
/** Görseli durur; dokununca, üstüne gelince ya da klavyeyle açılınca çerçevesi yüklenir. */
function open(box: HTMLElement, focus: boolean): void {
  if (box.dataset.hal) return;
  box.dataset.hal = 'yukleniyor';
  const frame = document.createElement('iframe');
  frame.title = `${box.dataset.ad}, canlı örnek`;
  frame.src = `${box.dataset.adres}&globals=theme:${isDark() ? 'dark' : 'light'}`;
  const poster = one('.canli__kapak', box)!;
  frame.style.blockSize = `${poster.offsetHeight}px`;
  // Yan yana duran ekranlar açılınca da aynı boyda kalır, içleri telefondaki gibi kayar.
  if (box.closest('.sutunlar')) frame.style.maxBlockSize = frame.style.blockSize;
  box.append(frame);
  frame.addEventListener('load', () => void ready(box, frame, focus));
}
async function ready(box: HTMLElement, frame: HTMLIFrameElement, focus: boolean): Promise<void> {
  // Aynı siteden gelir: içeriğin boyu okunabilir. Okunamazsa görselin boyunda kalır.
  const page = frame.contentDocument;
  for (let turn = 0; turn < 100 && page && !one('#storybook-root', page)?.childElementCount; turn++) await new Promise((done) => setTimeout(done, 100));
  if (page?.body) {
    let room = 120;
    const fit = () => {
      const height = page.getElementById('storybook-root')?.getBoundingClientRect().height ?? 0;
      const style = getComputedStyle(page.body);
      // Öğesine bağlı balon sabit durur ve sayfanın boyuna girmez: altı da sığar. Pencereyi dolduran katman sayılmaz.
      for (const part of all('#storybook-root *', page)) {
        const { bottom } = part.getBoundingClientRect();
        if (Math.abs(bottom - frame.clientHeight) > 1 && getComputedStyle(part).position === 'fixed') room = Math.max(room, bottom + 16);
      }
      if (height) frame.style.blockSize = `${Math.ceil(Math.max(room, height + parseFloat(style.paddingTop) + parseFloat(style.paddingBottom)))}px`;
    };
    new ResizeObserver(fit).observe(one('#storybook-root', page) ?? page.body);
    // Açılan liste ve pencere boyunu çerçeveden alır, alçak çerçevede kesilir. Yeri ilk açılışta genişler ve geri kapanmaz: okurun sayfası her dokunuşta oynamaz.
    new MutationObserver(() => {
      if (room >= layerRoom || !one(`:scope > :not(#storybook-root) :is(${['dialog', 'alertdialog', 'listbox', 'menu'].map((role) => `[role=${role}]`).join()})`, page.body)) return;
      room = layerRoom;
      fit();
    }).observe(page.body, { childList: true, subtree: true });
    fit();
  }
  box.dataset.hal = 'hazir';
  if (focus) frame.focus();
}
/** Storybook kitabın temasıyla açılır: koyu okuyan kişi orada da koyu görür. */
for (const press of ['click', 'auxclick'])
  document.addEventListener(
    press,
    ({ target }) => {
      const link = target instanceof Element && target.closest<HTMLAnchorElement>('a[href*="/storybook/"], a[href*="/native/"]');
      if (!link) return;
      const to = new URL(link.href);
      to.searchParams.set('globals', `theme:${isDark() ? 'dark' : 'light'}`);
      link.href = to.href;
    },
    true,
  );
function retheme(): void {
  for (const frame of all<HTMLIFrameElement>('.canli iframe')) frame.src = frame.src.replace(/theme:\w+/, `theme:${isDark() ? 'dark' : 'light'}`);
}
for (const box of all('.canli')) {
  const poster = one('.canli__kapak', box)!;
  let wait = 0;
  poster.addEventListener('pointerenter', (event) => {
    // Fareyle üstünde duran, bakmak istiyordur. Geçip giden için indirilmez.
    if (event.pointerType === 'mouse') wait = window.setTimeout(() => open(box, false), 250);
  });
  poster.addEventListener('pointerleave', () => clearTimeout(wait));
  poster.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey) return;
    event.preventDefault();
    open(box, true);
  });
}

// ─── Sekmeler ──────────────────────────────────────────────────────
function pick(tab: HTMLElement): void {
  const group = tab.closest<HTMLElement>('.sekme')!;
  const name = tab.dataset.ad!;
  if ('platform' in group.dataset) {
    root.dataset.platform = name;
    remember('tofygoPlatform', name);
    sync();
    return;
  }
  group.dataset.secili = name;
  for (const page of group.children) if (page.classList.contains('sekme__sayfa')) page.toggleAttribute('data-acik', (page as HTMLElement).dataset.ad === name);
  mark(group, name);
}
function mark(group: Element, name: string): void {
  for (const tab of group.firstElementChild!.children as HTMLCollectionOf<HTMLElement>) {
    const chosen = tab.dataset.ad === name;
    tab.setAttribute('aria-selected', String(chosen));
    tab.tabIndex = chosen ? 0 : -1;
  }
}
/** Bir yerde seçilen platform bütün sayfada, sonra bütün kitapta geçerlidir. */
const sync = () => {
  for (const group of all('.sekme[data-platform]')) mark(group, root.dataset.platform!);
};
sync();
for (const list of all('[role=tablist]')) {
  list.addEventListener('click', (event) => {
    const tab = (event.target as Element).closest<HTMLElement>('[role=tab]');
    if (!tab) return;
    // Yukarıdaki sekmeler de değişir; tıklanan yer ekranda kıpırdamasın.
    const before = tab.getBoundingClientRect().top;
    pick(tab);
    scrollBy({ top: tab.getBoundingClientRect().top - before, behavior: 'instant' });
  });
  list.addEventListener('keydown', (event) => {
    const tabs = [...list.children] as HTMLElement[];
    const at = tabs.indexOf(document.activeElement as HTMLElement);
    const to = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: tabs.length - 1 }[event.key];
    if (to === undefined) return;
    event.preventDefault();
    const next = tabs.at(to % tabs.length)!;
    next.focus();
    next.click();
  });
}

// ─── Kopyalama ve yeniden oynatma ──────────────────────────────────
/** Pano hiç yoksa da reddeder: iki durumda da okuyucuya söylenir. */
const write = async (words: string) => navigator.clipboard.writeText(words);
document.addEventListener('click', (event) => {
  const target = event.target as Element;
  const copy = target.closest<HTMLElement>('[data-kopyala]');
  if (copy) {
    const code = copy.dataset.kopyala;
    const block = copy.closest('.kod')?.querySelector('code');
    const tell = (label: string, heard: string) => {
      copy.lastElementChild!.textContent = label;
      say(heard);
      setTimeout(() => {
        copy.lastElementChild!.textContent = 'Kopyala';
        delete copy.dataset.oldu;
      }, 2000);
    };
    write(code || block!.textContent).then(
      () => {
        copy.dataset.oldu = '';
        tell('Kopyalandı', code ? `${code} kopyalandı` : 'Kod kopyalandı');
      },
      // Tarayıcı panoya izin vermediyse yazı seçili gelir: okuyucuya yalnızca kopyala tuşu kalır.
      () => {
        const by = 'Tarayıcı kopyalamaya izin vermedi. Seçili yazıyı kendiniz kopyalayın';
        if (code) {
          note.innerHTML = `${by}: <code>${text(code)}</code>`;
          note.dataset.bos = '';
        } else tell('Kopyalanamadı', `${by}.`);
        getSelection()?.selectAllChildren(block ?? note.lastElementChild!);
      },
    );
  }
  const again = target.closest('[data-yeniden]');
  if (again) replay(again.parentElement!);
});
function replay(box: Element): void {
  for (const animation of box.getAnimations({ subtree: true })) {
    animation.cancel();
    animation.play();
  }
}
/** Çizim ilk kez göründüğünde oynar: aşağıdaki hareket okuyucuyu bekler. */
const stage = new IntersectionObserver(
  (entries) => {
    for (const { isIntersecting, target } of entries)
      if (isIntersecting) {
        replay(target);
        stage.unobserve(target);
      }
  },
  { threshold: 0.6 },
);
if (!calm.matches) for (const box of all('[data-oynat]')) stage.observe(box);

// ─── Listeyi süzme ─────────────────────────────────────────────────
const sieve = one<HTMLInputElement>('.suzgec input');
if (sieve) {
  const word = one('.suzgec [role=status]')!;
  const families = all<HTMLDetailsElement>('.govde details').map((box) => ({ box, lines: all('tbody tr', box).map((line) => ({ line, text: flat(`${box.firstElementChild!.textContent} ${line.textContent}`) })) }));
  const sift = () => {
    const query = sieve.value.trim();
    let found = 0;
    for (const { box, lines } of families) {
      for (const { line, text } of lines) line.hidden = !fits(line.id, text, query);
      const own = lines.filter(({ line }) => !line.hidden).length;
      box.hidden = own === 0;
      box.open = query !== '' && own > 0;
      found += own;
    }
    // İçinde satır kalmayan bölümün başlığı da çekilir.
    for (const part of all('.bolum')) part.hidden = query !== '' && !one('details:not([hidden])', part);
    word.textContent = found ? `${found} token` : `“${query}” ile eşleşen token yok. Adından ya da değerinden bir parça yazın.`;
  };
  sieve.addEventListener('input', sift);
  // Aramadan gelen satır süzgeçte gizli kalmasın.
  addEventListener('hashchange', () => {
    sieve.value = '';
    sift();
  });
  sift();
}

// ─── Arama listesi ─────────────────────────────────────────────────
let index: Promise<Index> | undefined;
/** Liste ilk aramada bir kez iner; inmezse sonraki harfte yeniden istenir. */
const load = () =>
  (index ??= fetch(`${base}varlik/arama.json`).then((answer) => {
    if (!answer.ok) throw new Error(String(answer.status));
    return answer.json() as Promise<Index>;
  })).catch((error: unknown) => {
    index = undefined;
    throw error;
  });
const notLoaded = 'Arama listesi inmedi. Bağlantınızı yoklayıp yeniden yazın.';

// ─── Bileşen duvarı ───────────────────────────────────────────────
const wall = one('.duvar');
if (wall) {
  const bar = one('.duvar__ust', wall)!;
  const word = one<HTMLInputElement>('input', bar)!;
  const list = one('.duvar__liste', bar)!;
  const note = one('.duvar__soz', wall)!;
  const choices = all('[data-kitle-sec]', bar);
  const cards = all('li[data-id]', wall);
  const lines = all('tr[data-id]');
  const fitting = (from: HTMLElement[], audience: string) => from.filter((item) => !item.hidden && item.dataset.kitle!.includes(audience));
  const count = (from: Element, number: number) => {
    one('.duvar__sayi', from)!.textContent = String(number);
  };
  /** Kimin ekranı ve görünüm de adresten okunur: geri tuşu ve paylaşılan bağlantı aynı yeri açar. */
  const draw = () => {
    const query = new URLSearchParams(location.search);
    root.dataset.kitle = query.get('kitle') ?? '';
    root.dataset.gorunum = query.get('gorunum') ?? '';
    const audience = root.dataset.kitle;
    for (const choice of choices) {
      choice.setAttribute('aria-pressed', String(choice.dataset.kitleSec === audience));
      count(choice, fitting(cards, choice.dataset.kitleSec!).length);
    }
    list.setAttribute('aria-pressed', String(root.dataset.gorunum === 'liste'));
    for (const group of all('.duvar__grup', wall)) count(group, fitting(all('li', group), audience).length);
  };
  /** Süzülen sayfa kısalır: aşağıda okuyan sonuçların başına döner. */
  const top = () => {
    if (wall.getBoundingClientRect().top < 0) wall.scrollIntoView({ behavior: 'instant' });
  };
  let near = false;
  const tell = () => {
    const [here, everyone] = [fitting(cards, root.dataset.kitle!).length, fitting(cards, '').length];
    const typed = `“${word.value.trim()}”`;
    note.textContent = near ? `${typed} ile eşleşen bileşen yok. ${everyone ? 'En yakın olanlar:' : 'Başka bir adla arayın.'}` : here ? `${here} bileşen` : `${typed} bu seçimde yok. “Hepsi” ${everyone} bileşen gösterir.`;
    note.toggleAttribute('data-bos', near || !here);
  };
  const keep = (name: string, value: string, how: 'pushState' | 'replaceState') => {
    const to = new URL(location.href);
    if (value) to.searchParams.set(name, value);
    else to.searchParams.delete(name);
    history[how](null, '', to);
  };
  const go = (name: string, value: string) => {
    keep(name, value, 'pushState');
    draw();
    top();
    tell();
  };
  /** Yazılan söze uymayan çekilir. */
  const sift = async () => {
    const query = word.value;
    let kept: ReturnType<typeof componentsFor> | undefined;
    try {
      if (query.trim()) kept = componentsFor(await load(), query);
    } catch {
      note.textContent = notLoaded;
      note.dataset.bos = '';
      return;
    } finally {
      delete root.dataset.bekliyor;
    }
    if (query !== word.value) return;
    near = kept?.near ?? false;
    for (const item of [...cards, ...lines]) item.hidden = kept !== undefined && !kept.ids.includes(item.dataset.id!);
    draw();
    tell();
  };
  /** Aranan söz de adrestedir: bir bileşene bakıp dönen, bıraktığı listeyi bulur. */
  const restore = () => {
    word.value = new URLSearchParams(location.search).get('ara') ?? '';
    void sift();
  };
  bar.addEventListener('click', (event) => {
    const button = (event.target as Element).closest('button');
    if (!button) return;
    if (button === list) go('gorunum', root.dataset.gorunum === 'liste' ? '' : 'liste');
    else go('kitle', button.dataset.kitleSec!);
  });
  addEventListener('popstate', restore);
  word.addEventListener('focus', () => void load().catch(() => undefined));
  word.addEventListener('input', () => {
    keep('ara', word.value.trim(), 'replaceState');
    void sift().then(top);
  });
  if (new URLSearchParams(location.search).get('ara')) restore();
  else draw();
}

// ─── Adresteki yer açık gelir ──────────────────────────────────────
/** Soru ya da token satırı kapalı bir bölümün içindedir: önce bölümü açılır, sonra yerine gidilir. */
const openTarget = () => {
  const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
  const box = target?.closest('details');
  if (!target || !box) return;
  box.open = true;
  target.scrollIntoView();
};
addEventListener('hashchange', openTarget);
openTarget();

// ─── İçindekiler ───────────────────────────────────────────────────
const contents = one('.icindekiler');
const links = all<HTMLAnchorElement>('.icindekiler a');
const heads = links.map((link) => document.getElementById(link.hash.slice(1))!);
let waiting = false;
let last = scrollY;
let reading = -1;
function track(): void {
  waiting = false;
  // Parmağın ufak titremesi yön sayılmaz.
  if (Math.abs(scrollY - last) > 8) {
    root.toggleAttribute('data-okuyor', scrollY > last && scrollY > innerHeight / 4);
    last = scrollY;
  }
  const line = innerHeight * 0.35;
  const end = scrollY + innerHeight >= root.scrollHeight - 2;
  const at = end ? heads.length - 1 : heads.findLastIndex((head) => head.getBoundingClientRect().top <= line);
  if (at === reading) return;
  links[reading]?.removeAttribute('aria-current');
  links[at]?.setAttribute('aria-current', 'location');
  // Listenin tamamı sığmıyorsa okunan satır görünür yerde kalır.
  contents!.scrollTop = (links[at]?.offsetTop ?? 0) - contents!.clientHeight / 2;
  reading = at;
}
if (links.length) {
  track();
  addEventListener(
    'scroll',
    () => {
      if (!waiting) requestAnimationFrame(track);
      waiting = true;
    },
    { passive: true },
  );
}
contents?.addEventListener('click', (event) => {
  if ((event.target as Element).closest('a') && (event.currentTarget as Element).matches(':popover-open')) (event.currentTarget as HTMLElement).hidePopover();
});

// Menü uzunsa bulunulan sayfa görünür yerde açılır.
const current = one('.menu [aria-current]');
const menu = one('.menu');
const reveal = () => {
  if (current && menu) menu.scrollTop = Math.max(0, current.offsetTop - menu.clientHeight / 2);
};
reveal();
menu?.addEventListener('toggle', reveal);

// ─── Kapaktaki Tofy ────────────────────────────────────────────────
// Önce duran resmi görünür; sayfa bitince hareketlisi onun yerine geçer.
const tofy = one<HTMLImageElement>('[data-canli-resim]');
if (tofy && !calm.matches)
  addEventListener('load', () => {
    const image = new Image();
    image.src = tofy.dataset.canliResim!;
    void image.decode().then(() => {
      tofy.src = image.src;
    });
  });

// ─── Arama ─────────────────────────────────────────────────────────
const dialog = one<HTMLDialogElement>('.ara')!;
const field = one<HTMLInputElement>('input', dialog)!;
const results = one('#ara-sonuc')!;
const note = one('.ara__soz', dialog)!;
let chosen = 0;
/** Bir seferde görünen sonuç. Kalanını son satır getirir. */
const shown = 12;
function show(): void {
  if (dialog.open) return;
  dialog.showModal();
  field.select();
  void fill();
}
for (const button of all('[data-ara]')) button.addEventListener('click', show);
addEventListener('keydown', (event) => {
  const typing = (event.target as Element).closest?.('input, textarea, select, [contenteditable]');
  if ((event.key === '/' && !typing) || (event.key.toLowerCase() === 'k' && (event.metaKey || event.ctrlKey))) {
    event.preventDefault();
    show();
  }
});
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});
const text = (value: string) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
/** Aramada görünen ikon: dosyası maske olur, rengini yazıdan alır. */
const sign = (name: string) => `<span class="im" style="mask-image:url(${base}varlik/ikon/${name}.svg)"></span>`;
/** Satırın solundaki resim: bileşenin görseli, rengin kendisi, token'ın değeri, ikon ya da sayfanın ikonu. */
function look({ kind, crop, colors, value, sign: name, tone }: Line): string {
  if (crop) {
    const [picture, scale, x, y, ground] = crop;
    return `<span class="ara__resim kesim"${ground ? ` data-ton="${ground}"` : ''} style="--en:${scale};--x:${x};--y:${y}"><img src="${base}gorsel/${picture}${isDark() ? '-koyu' : ''}.png" alt="" loading="lazy" decoding="async"></span>`;
  }
  if (colors) return `<span class="ara__resim ara__renk">${colors.map((color) => `<span style="background:${color}"></span>`).join('')}</span>`;
  if (value) return `<span class="ara__resim">${text(value)}</span>`;
  return `<span class="ara__resim"${kind === 'İkon' || kind === 'Token' ? '' : ` data-ton="${tone}"${tone === 'brand' ? '' : ' data-theme="light"'}`}>${sign(name)}</span>`;
}
function row(line: Line, index: number): string {
  const { kind, title, slug, line: about, others, code } = line;
  const more = others.slice(0, 3).map((other) => `<a href="${base}${other.slug}" tabindex="-1">${text(other.place)}</a>`);
  return `<div role="row" class="ara__satir" aria-selected="false"><span role="gridcell"><a id="ara-${index}" class="ara__git" href="${base}${slug || './'}" tabindex="-1">${look(line)}<span class="ara__yazi"><strong>${title.map((part, at) => (at % 2 ? `<mark>${text(part)}</mark>` : text(part))).join('').replace(/(?<=\w)\.(?=\w)/g, '.<wbr>')}</strong> <span class="ara__tur">${kind}</span> <span>${text(about)}</span></span></a></span>${more.length ? `<span role="gridcell" class="ara__ek">Şurada da: ${more.join(', ')}</span>` : ''}${code ? `<span role="gridcell"><button type="button" class="dugme dugme--sessiz ara__kopya" tabindex="-1" data-kopyala="${text(code)}" title="${text(code)}">${sign('copy')}<span>Kopyala</span></button></span>` : ''}</div>`;
}
const moreRow = (at: number, rest: number) => `<div role="row" class="ara__satir" aria-selected="false"><span role="gridcell"><button type="button" id="ara-${at}" class="ara__git" tabindex="-1" data-kalan><span class="ara__resim" aria-hidden="true">+${rest}</span><span class="ara__yazi"><strong>Kalan ${rest} sonucu göster</strong></span></button></span></div>`;
async function fill(limit = shown): Promise<void> {
  const query = field.value;
  let list: Index;
  try {
    list = await load();
  } catch {
    results.replaceChildren();
    note.textContent = notLoaded;
    note.dataset.bos = '';
    return;
  }
  if (query !== field.value) return;
  // Boş sonuç çıkmaz sokak değildir: benzeyen adlar, o da yoksa başlanacak yerler durur.
  const { lines, found, near } = linesFor(list, query, root.dataset.platform === 'react-native', limit);
  results.innerHTML = lines.map(row).join('') + (found > lines.length ? moreRow(lines.length, found - lines.length) : '');
  results.scrollTop = 0;
  field.setAttribute('aria-expanded', 'true');
  note.textContent = !query.trim() ? '' : found ? `${found} sonuç` : `“${query}” için sonuç yok. ${near ? 'En yakın adlar:' : 'Buralardan başlayabilirsiniz:'}`;
  note.toggleAttribute('data-bos', !found);
  // Kalanlar açılınca seçim ilk yeni satıra geçer: basılan yerde o durur.
  choose(limit === shown ? 0 : shown);
}
/** Seçili satırın öteki bağlantıları ve “Kopyala”sı Tab sırasına girer, ötekilerinki girmez. */
function choose(index: number): void {
  chosen = index;
  [...results.children].forEach((row, at) => {
    row.setAttribute('aria-selected', String(at === index));
    for (const stop of all('.ara__ek a, button', row)) stop.tabIndex = at === index ? 0 : -1;
  });
  field.setAttribute('aria-activedescendant', `ara-${index}`);
  results.children[index]!.scrollIntoView({ block: 'nearest' });
}
field.addEventListener('input', () => void fill());
dialog.addEventListener('keydown', (event) => {
  const count = results.childElementCount;
  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    event.preventDefault();
    // “Kopyala”dan sonra da ok satır değiştirir: yazılan yere dönülür.
    field.focus();
    if (count) choose((chosen + (event.key === 'ArrowDown' ? 1 : -1) + count) % count);
  } else if (event.key === 'Enter' && event.target === field) {
    event.preventDefault();
    results.children[chosen]?.querySelector<HTMLElement>('a, [data-kalan]')?.click();
  }
});
results.addEventListener('click', async (event) => {
  const target = event.target as Element;
  if (target.closest('a')) dialog.close();
  if (!target.closest('[data-kalan]')) return;
  const typing = document.activeElement === field;
  await fill(Infinity);
  // Basanın odağı da oraya geçer. Kutudan basanınki kutuda kalır; telefonda klavye boşuna açılmaz.
  if (!typing) one(`#ara-${shown}`, results)?.focus();
});
