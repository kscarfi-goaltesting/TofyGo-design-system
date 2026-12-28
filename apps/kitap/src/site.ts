// Sitenin bütün betiği. Olmadığında sayfa yine okunur; burada yalnızca kolaylıklar durur.
import { fits, flat, nearest, search, type Index } from './ara.ts';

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
const say = (text: string) => {
  one('[data-soz]')!.textContent = text;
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
    const fit = () => {
      const height = page.getElementById('storybook-root')?.getBoundingClientRect().height ?? 0;
      const style = getComputedStyle(page.body);
      if (height) frame.style.blockSize = `${Math.ceil(Math.max(120, height + parseFloat(style.paddingTop) + parseFloat(style.paddingBottom)))}px`;
    };
    new ResizeObserver(fit).observe(one('#storybook-root', page) ?? page.body);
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
document.addEventListener('click', (event) => {
  const target = event.target as Element;
  const copy = target.closest<HTMLElement>('[data-kopyala]');
  if (copy) {
    void navigator.clipboard.writeText(copy.closest('.kod')!.querySelector('code')!.textContent).then(() => {
      const label = copy.lastElementChild!;
      label.textContent = 'Kopyalandı';
      say('Kod kopyalandı');
      setTimeout(() => (label.textContent = 'Kopyala'), 2000);
    });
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
const links = all<HTMLAnchorElement>('.icindekiler a');
const heads = links.map((link) => document.getElementById(link.hash.slice(1))!);
let waiting = false;
let last = scrollY;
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
  links.forEach((link, index) => {
    link.toggleAttribute('data-gecti', index <= at);
    if (index === at) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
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
one('.icindekiler')?.addEventListener('click', (event) => {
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
let index: Promise<Index> | undefined;
let chosen = 0;
const load = () => (index ??= fetch(`${base}varlik/arama.json`).then((answer) => answer.json() as Promise<Index>));
const button = one('[data-ara]');
button?.addEventListener('pointerenter', () => void load());
function show(): void {
  if (dialog.open) return;
  void load();
  dialog.showModal();
  field.select();
  void fill();
}
button?.addEventListener('click', show);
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
const text = (value: string) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
async function fill(): Promise<void> {
  const query = field.value;
  let list: Index;
  try {
    list = await load();
  } catch {
    index = undefined;
    note.textContent = 'Arama listesi inmedi. Bağlantınızı yoklayıp yeniden yazın.';
    return;
  }
  if (query !== field.value) return;
  const found = search(list, query);
  const near = found.length ? [] : nearest(list, query);
  // Boş sonuç çıkmaz sokak değildir: benzeyen adlar, o da yoksa başlanacak yerler durur.
  const shown = [found, near].find(({ length }) => length) ?? search(list, '');
  // Ekranda tek Street Light alanı olur; listede o bölümün açık tonu durur.
  results.innerHTML = shown
    .map(({ title, slug, line, tone }, index) => `<li role="presentation"><a role="option" id="ara-${index}" aria-selected="false" href="${base}${slug || './'}" tabindex="-1"><svg class="pati" data-ton="${tone === 'street-light' ? 'sun' : tone}" data-theme="light" viewBox="0 0 480 384" aria-hidden="true"><use href="#pati"/></svg><strong>${title.map((part, at) => (at % 2 ? `<mark>${text(part)}</mark>` : text(part))).join('')}</strong><span>${text(line)}</span></a></li>`)
    .join('');
  field.setAttribute('aria-expanded', 'true');
  note.textContent = found.length ? '' : `“${query}” için sonuç yok. ${near.length ? 'En yakın adlar:' : 'Buralardan başlayabilirsiniz:'}`;
  choose(0);
}
function choose(index: number): void {
  chosen = index;
  [...results.children].forEach((row, at) => row.firstElementChild!.setAttribute('aria-selected', String(at === index)));
  field.setAttribute('aria-activedescendant', `ara-${index}`);
  results.children[index]!.scrollIntoView({ block: 'nearest' });
}
field.addEventListener('input', () => void fill());
field.addEventListener('keydown', (event) => {
  const count = results.childElementCount;
  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    event.preventDefault();
    if (count) choose((chosen + (event.key === 'ArrowDown' ? 1 : -1) + count) % count);
  } else if (event.key === 'Enter') {
    event.preventDefault();
    results.children[chosen]?.querySelector('a')?.click();
  }
});
results.addEventListener('click', () => dialog.close());
