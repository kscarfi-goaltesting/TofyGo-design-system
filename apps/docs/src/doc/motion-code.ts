/**
 * Bir hareket anının kopyalanan kodu. Token adından ve anın cümlesinden kurulur, elle yazılmaz.
 * Storybook sayfası ve kitap aynı satırları gösterir; bu dosya bu yüzden React ve tarayıcı istemez.
 */
export interface Moment { when: string; what: string; tokens: string[] }
export interface MomentCode {
  /** Seçicisi ve özelliğiyle CSS. Web'de bileşenle yapılan işte JSX. */
  web: string;
  native: string;
  /** Birkaç satıra sığmayan an: `src/recipes` içindeki tarif. */
  recipe?: string;
}

/** Web kodunun iki parçası: stil dosyasına giden CSS ve bileşenle yazılan JSX. */
export const split = (web: string): { css: string; jsx: string } => {
  const parts = web.split(/\n\n(?=[.<])/);
  return { css: parts.filter((part) => part.startsWith('.')).join('\n\n'), jsx: parts.filter((part) => part.startsWith('<')).join('\n') };
};

/** Native satırların bir kez istediği baş. */
export const nativeSetup = (code: string): string => {
  const helpers = ['animate', 'fade', 'fadeOut', 'rise', 'settleFrom', 'slideUp', 'transition', 'transitions'].filter((name) => new RegExp(`(?<![.\\w])${name}\\b`).test(code));
  const keyframes = /\bKeyframes\b/.test(code);
  const parts = ['Icon', 'ProgressBar', 'Spinner', 'CharacterStage', 'ScreenTransition'].filter((name) => code.includes(`<${name} `));
  return [
    code.includes('Animated.') && "import Animated from 'react-native-reanimated';",
    code.includes('{StarIcon}') && "import { StarIcon } from '@ds/icons';",
    `import { ${[...parts, ...helpers, ...(/\bt\./.test(code) ? ['useTokens'] : []), ...(keyframes ? ['type Keyframes'] : [])].join(', ')} } from '@ds/react-native';`,
    /\bt\./.test(code) && '\nconst t = useTokens(); // bileşenin içinde',
  ]
    .filter(Boolean)
    .join('\n');
};

/** Birkaç satıra sığmayan token'lar ve onları gösteren tarif. */
const recipes: [token: RegExp, recipe: string][] = [
  [/^motion\.stamp-/, 'damga'],
  [/^motion\.flip/, 'kart'],
  [/^motion\.progress$/, 'cubuk'],
  [/^motion\.sheet$/, 'panel'],
  [/^(?:motion|delay)\.land$/, 'uzun-yol'],
  [/^(?:motion\.emblem-|delay\.(?:segment|letter|bar)$)/, 'sirayla'],
];
export const recipeNames: Record<string, string> = { damga: 'Damganın basması', kart: 'Kartın dönmesi', cubuk: 'Çubuğun dolması', panel: 'Alttan gelen panel', 'uzun-yol': 'Uzun yol', sirayla: 'Sırayla gelme' };

const camel = (id: string) => `t.${id.replace(/-(\w)/g, (_, letter: string) => letter.toUpperCase())}`;
const css = (id: string) => `var(--ds-${id.replace('.', '-')})`;
const block = (selector: string, lines: string[]) => `${selector} {\n${lines.map((line) => line && `  ${line}`).join('\n')}\n}`;
const view = (...style: string[]) => (style.length === 1 ? `<Animated.View style={${style[0]}} />` : `<Animated.View\n  style={[\n${style.map((line) => `    ${line},`).join('\n')}\n  ]}\n/>`);

/** Anın kodu. Süresi olmayan, parmağı izleyen ya da kendiliğinden azalan anlarda `null`. */
export function momentCode(component: string, { what, tokens }: Moment): MomentCode | null {
  const recipe = recipes.find(([pattern]) => tokens.some((id) => pattern.test(id)))?.[1];
  // Üç parçalı hareketin kodu tarifin kendisidir.
  if (recipe === 'uzun-yol') return { web: '', native: '', recipe };
  const has = (id: string) => tokens.includes(id);
  const says = (pattern: RegExp) => pattern.test(what);
  const name = `.${component}`;
  const web: string[] = [];
  const native: string[] = [];
  const delay = ['delay.answer', 'delay.pair'].find(has);
  /** Gelişe eklenen bekleme. Azaltılmış harekette süreyle birlikte düşer. */
  const wait = delay ? [`animation-delay: ${css(delay)};`] : [];
  const late = delay ? `, { delay: ${camel(delay)} }` : '';
  let used = false;
  /** Geliş alttan değilse: yukarıdan iner ya da yandan kayar. Ortak kareler yalnızca alttan gelir. */
  const side = says(/yandan|yanından/) ? 'X' : says(/iner|[Yy]ukarı çıkar/) && !says(/^Aşağı/) ? 'Y' : null;
  /** Belirme, aynı öğenin gelişine katılır. */
  const enter = (selector: string, frames: string, from: string, id: string) => {
    used ||= has('motion.fade');
    web.push(block(selector, has('motion.fade') ? ['animation:', `  ${frames} ${css(id)} backwards,`, `  ds-fade ${css('motion.fade')} backwards;`, ...wait] : [`animation: ${frames} ${css(id)} backwards;`, ...wait]));
    native.push(view(`animate([${from}, ${camel(id)}${late}]${has('motion.fade') ? `, [fade, t.motion.fade${late}]` : ''})`));
  };
  const arrive = (selector: string, id: string) => {
    if (!side) return enter(selector, 'ds-rise', 'rise(t.offset.enter)', id);
    used ||= has('motion.fade');
    const [offset, from] = side === 'X' ? [css('offset.enter'), 't.offset.enter'] : [`calc(${css('offset.enter')} * -1)`, '-t.offset.enter'];
    const fades = has('motion.fade');
    web.push(
      block(selector, [
        ...(fades ? ['transition:', `  transform ${css(id)},`, `  opacity ${css('motion.fade')};`] : [`transition: transform ${css(id)};`]),
        '',
        '@starting-style {',
        ...(fades ? ['  opacity: 0;'] : []),
        `  transform: translate${side}(${offset});`,
        '}',
      ]),
    );
    const frames = side === 'Y' ? `rise(${from})` : `{ from: { transform: [{ translateX: ${from} }] }, to: { transform: [{ translateX: 0 }] } }`;
    native.push(view(`animate([${frames}, ${camel(id)}]${fades ? ', [fade, t.motion.fade]' : ''})`));
  };
  /** Açılan katman: tetikleyicisinin yönünden büyür, kapanırken aynı yere küçülür. */
  const unfold = () => {
    used = true;
    const away = ['opacity: 0;', `transform: scale(${css('overlay.scale')});`];
    web.push(
      block(`${name}__panel`, ['transform-origin: var(--trigger-anchor-point, center);', 'transition:', `  transform ${css('motion.open')},`, `  opacity ${css('motion.fade')};`, '', '@starting-style {', ...away.map((line) => `  ${line}`), '}']),
      block(`${name}__panel[data-closing]`, [...away, 'transition:', `  transform ${css('motion.close')},`, `  opacity ${css('motion.fade')};`]),
    );
    native.push(view('{ transformOrigin: origin, opacity: open ? 1 : 0, transform: [{ scale: open ? 1 : t.overlay.scale }] }', "transitions([open ? t.motion.open : t.motion.close, 'transform'], [t.motion.fade, 'opacity'])"));
  };
  const settle = (part: string, id: string) => enter(`${name}__${part}`, 'ds-settle', 'settleFrom(t.scale.mark)', id);
  /** Yeni yer, değişkenle verilir; geçiş yalnızca `transform` üstündedir. */
  const move = (part: string, id: string, axis: 'X' | 'Y' = 'X') => {
    const at = axis.toLowerCase();
    web.push(block(`${name}__${part}`, [`transform: translate${axis}(var(--${at}));`, `transition: transform ${css(id)};`]));
    native.push(view(`{ transform: [{ translate${axis}: ${at} }] }`, `transition(${camel(id)}, 'transform')`));
  };
  const turn = (id: string) => {
    web.push(block(`${name}__arrow`, [`transition: transform ${css(id)};`]), block(`${name}[data-open] ${name}__arrow`, ['transform: rotate(180deg);']));
    native.push(view("{ transform: [{ rotate: open ? '180deg' : '0deg' }] }", `transition(${camel(id)}, 'transform')`));
  };
  /** Üstteki renk katmanı: zemin rengi canlanmaz, katmanın görünürlüğü canlanır. */
  const layer = (part: string, id: string, state: string) => {
    web.push(block(`${name}__${part}`, ['opacity: 0;', `transition: opacity ${css(id)};`]), block(`${name}[data-${state}] ${name}__${part}`, ['opacity: 1;']));
    native.push(view(`{ opacity: ${state} ? 1 : 0 }`, `transition(${camel(id)}, 'opacity')`));
  };

  // Basış: gövde iner ya da yalnızca ton koyulaşır.
  const [down, up, trace] = [has('motion.press-in'), has('motion.press-out'), has('motion.trace')];
  const lifts = has('motion.lift');
  const grows = (has('scale.lifted') && down) || (up && says(/büyür/));
  const sinks = !grows && !lifts && (says(/iner|yerine döner|döner\.$/i) || (down && !trace && !says(/ton belirir|zemin/)));
  /** Basınca gelen kural `:active` altında, bırakınca geçerli olan öğenin kendisinde durur. */
  const press = (selector: string, active: string, value: string) => {
    if (up) web.push(block(selector, [`transition: transform ${css('motion.press-out')};`]));
    if (down) web.push(block(active, [`transform: ${value};`, `transition: transform ${css('motion.press-in')};`]));
  };
  const toned = says(/ton|zemin/);
  if (grows) {
    press(`${name}__thumb`, `${name}__thumb:active`, `scale(${css('scale.lifted')})`);
    native.push(view('{ transform: [{ scale: pressed ? t.scale.lifted : 1 }] }', "transition(pressed ? t.motion.pressIn : t.motion.pressOut, 'transform')"));
  } else if ((down || up) && sinks) {
    press(name, `${name}:active`, `translateY(${css('offset.press')})`);
    native.push(view('{ transform: [{ translateY: pressed ? t.offset.press : 0 }] }', "transition(pressed ? t.motion.pressIn : t.motion.pressOut, 'transform')"));
  }
  if (trace && says(/yürü/)) layer('step', 'motion.trace', 'passed');
  else if ((trace || (down && (toned || !sinks))) && !grows && !lifts && !has('motion.state')) {
    if (trace) web.push(block(`${name}__tone`, ['opacity: 0;', `transition: opacity ${css('motion.trace')};`]));
    if (down) web.push(block(`${name}:active ${name}__tone`, ['opacity: 1;', `transition: opacity ${css('motion.press-in')};`]));
    native.push(view('{ opacity: pressed ? 1 : 0 }', "transition(pressed ? t.motion.pressIn : t.motion.trace, 'opacity')"));
  }
  if (lifts) {
    web.push(block(`${name}__picture`, [`transition: transform ${css('motion.press-in')};`]), block(`${name}[data-lifted] ${name}__picture`, [`transform: scale(${css('scale.lifted')});`, `transition: transform ${css('motion.lift')};`]));
    native.push(view('{ transform: [{ scale: lifted ? t.scale.lifted : 1 }] }', "transition(lifted ? t.motion.lift : t.motion.pressIn, 'transform')"));
  }

  // Durum rengi ve sesle değişen ölçü.
  if (has('motion.state')) {
    if (says(/büyüyüp|uzar/)) {
      web.push(block(`${name}__bar`, ['transform: scaleY(var(--level));', `transition: transform ${css('motion.state')};`]));
      native.push(view('{ transform: [{ scaleY: level }] }', "transition(t.motion.state, 'transform')"));
    } else layer('fill', 'motion.state', 'selected');
  }
  if (has('motion.slide')) {
    if (says(/alttan/)) {
      used = has('motion.fade');
      web.push(block(name, ['animation:', `  ds-slide-up ${css('motion.slide')} backwards,`, `  ds-fade ${css('motion.fade')} backwards;`, ...wait]));
      native.push(view(`animate([slideUp, t.motion.slide${late}], [fade, t.motion.fade${late}])`));
    } else move('marker', 'motion.slide');
  }
  if (has('motion.toggle')) {
    if (says(/ok döner/)) turn('motion.toggle');
    else move('knob', 'motion.toggle');
  }
  if (has('motion.screen')) move('page', 'motion.screen');
  // Kapak ve gece ekrandaki parçadan büyür: yerini bileşen bulur, uygulama yalnızca türünü yazar.
  const kind = ['cover', 'night'].find((name) => tokens.some((id) => id.startsWith(`motion.${name}-`)));
  if (kind) {
    const change = `<ScreenTransition screenKey={step} kind="${kind}">{page}</ScreenTransition>`;
    web.push(change);
    native.push(change);
  }

  // Gelişler.
  const inSheet = has('motion.sheet') && !has('motion.open');
  if (has('motion.appear')) arrive(name, 'motion.appear');
  if (has('motion.open')) {
    if (says(/^Ok /)) turn('motion.open');
    else if (says(/^Parmağı izler/)) move('panel', 'motion.open', 'Y');
    else if (says(/yukarı kayar/)) move('panel', 'motion.open', 'Y');
    else if (says(/durağa|nokta/) && !says(/büyür/)) move('track', 'motion.open');
    else if (says(/büyü/)) {
      unfold();
      if (says(/ok (?:yukarı )?döner/) && !has('motion.toggle')) turn('motion.open');
    } else {
      arrive(`${name}__panel`, 'motion.open');
      if (says(/ok (?:yukarı )?döner/) && !has('motion.toggle')) turn('motion.open');
    }
  }
  if (has('motion.place') && recipe !== 'sirayla' && recipe !== 'damga') {
    if (says(/alttan yerine/)) enter(`${name}__value`, 'ds-rise', 'rise(t.offset.enter)', 'motion.place');
    else if (says(/kayar|uçar|adıma oturur|yerlerine|noktalı çizgi|geride kalıp|başa oturur/)) move('item', 'motion.place', says(/adıma|birbirinin/) ? 'X' : 'Y');
    else settle(has('motion.check') ? 'item' : 'mark', 'motion.place');
  }
  if (has('motion.check')) {
    if (says(/eğik/)) {
      used ||= has('motion.fade');
      web.push(block(`${name}__mark`, [`transition: transform ${css('motion.check')};`, '', '@starting-style {', `  transform: rotate(calc(${css('tilt.mark')} * -1)) scale(${css('scale.mark')});`, '}']));
      native.push('// İşaret eğik ve küçük gelir, düz oturur.\nconst press: Keyframes = {\n  from: { transform: [{ rotate: `${-t.tilt.mark}deg` }, { scale: t.scale.mark }] },\n  to: { transform: [{ rotate: \'0deg\' }, { scale: 1 }] },\n};\n\n' + view(`animate([press, t.motion.check${late}])`));
    } else settle('mark', 'motion.check');
  }
  if (has('motion.notch')) enter(`${name}__walker`, 'ds-pat', 'pat(t)', 'motion.notch');
  if (has('motion.icon')) {
    if (says(/tekrar|sırayla/)) {
      web.push('<Icon icon={StarIcon} playing={playing} />');
      native.push('<Icon icon={StarIcon} playing={playing} />');
    } else if (says(/[İi]kon|dalga|ok bir tur/)) {
      web.push('<Icon icon={StarIcon} playKey={count} />');
      native.push('<Icon icon={StarIcon} playKey={count} />');
    } else settle('drop', 'motion.icon');
  }
  if (has('motion.loading')) {
    const bar = component === 'progress-bar' ? '<ProgressBar label="Loading" value={null} />' : '<Spinner label="Loading" />';
    web.push(bar);
    native.push(bar);
  }
  if (has('ease.flow')) {
    web.push(block(`${name}__window`, [`transition: transform 3000ms ${css('ease.flow')};`]));
    native.push(view('{ transform: [{ scale }] }', "transition({ duration: 3000, delay: 0, easing: t.ease.flow }, 'transform')"));
  }

  // Gidiş ve tek başına belirme.
  if (has('motion.close') && !(has('motion.open') && says(/büyü/))) {
    used = true;
    web.push(block(`${name}[data-closing]`, ['opacity: 0;', `transform: translateY(${says(/yukarı çıkar/i) ? `calc(${css('offset.enter')} * -1)` : css('offset.enter')});`, 'transition:', `  transform ${css('motion.close')},`, `  opacity ${css('motion.close')};`]));
    native.push(view(`{ opacity: open ? 1 : 0, transform: [{ translateY: open ? 0 : ${says(/yukarı çıkar/i) ? '-' : ''}t.offset.enter }] }`, "transitions([t.motion.close, 'transform'], [t.motion.close, 'opacity'])"));
  }
  if (has('motion.fade') && !used && !inSheet && !['damga', 'kart'].includes(recipe ?? '')) {
    const both = says(/belirir (?:ve|ya da) (?:silinir|solar)/);
    const gone = both || (says(/silinir|solar/) && !says(/belir|gelir|gelip|oturur/));
    if (!gone || both) {
      web.push(block(web.length ? `${name}__content` : name, [`animation: ds-fade ${css('motion.fade')} backwards;`]));
      native.push(view('animate([fade, t.motion.fade])'));
    }
    if (gone) {
      web.push(block(`${name}${both ? '' : says(/Yazı/) ? '__label' : '__mark'}[data-closing]`, [`animation: ds-fade-out ${css('motion.fade')} forwards;`]));
      native.push(view('animate([fadeOut, t.motion.fade])'));
    }
  }
  if (tokens.some((id) => /^budget\.|^delay\.breath$/.test(id))) {
    const stage = `<CharacterStage motion="${component === 'character-stage' ? 'hello' : 'correct'}" playKey={count} />`;
    web.push(stage);
    native.push(stage);
  }
  if (web.length === 0 && !recipe) return null;
  return { web: web.join('\n\n'), native: native.join('\n\n'), ...(recipe && { recipe }) };
}

/** Kodu olmayan anın nedeni. */
export const noCode = ({ tokens }: Moment): string => (tokens.includes('motion.reduced') ? 'Ek kod gerekmez: azaltılmış harekette token’ın süresi kendiliğinden düşer.' : 'Süresi yoktur, kod istemez.');
