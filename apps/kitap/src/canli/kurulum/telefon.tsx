// Telefonun içi: sayfadaki kodun okunan adımda kurduğu ekran. Yalnızca gösterir, okuyanın odağını almaz.
import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { timing } from '@ds/core';
import { right, screens } from 'virtual:adimlar';
import { host, show, useAsked } from '../cerceve.tsx';
import { page } from '../tema.ts';
import { stops } from './adimlar.ts';

// Tek başına açılınca durağı ve temayı adres söyler: resimler böyle çekilir.
const asked = new URLSearchParams(location.search);
if (!host) page.dataset.theme = asked.get('tema') ?? 'auto';
const first = Number(host?.dataset.durak ?? asked.get('durak') ?? 0);

/** Doğru şıkka basar. `settled`: cevap önceki ekranda da verilmişti; şık yeniden yeşermez, ilerleme baştan dolmaz. */
function answer(settled: boolean) {
  const option = [...document.querySelectorAll<HTMLElement>('.ds-answer-option')].find((one) => one.textContent.includes(right));
  if (!option) throw new Error(`"${right}" şıkkı ekranda yok`);
  document.documentElement.toggleAttribute('data-oturmus', settled);
  option.click();
  setTimeout(() => document.documentElement.removeAttribute('data-oturmus'), timing.answerBar);
}

function Phone() {
  const [at, setAt] = useState(first);
  const now = useRef(first);
  const turn = useCallback((value: string) => {
    const [from, to] = [stops[now.current]!, stops[Number(value)]!];
    now.current = Number(value);
    if (from.screen === to.screen && from.answered === to.answered) return;
    const change = () => {
      flushSync(() => setAt(Number(value)));
      if (to.answered) answer(from.answered);
    };
    // Gelen parça yerine kayar, giden parça geldiği yoldan döner. Tarayıcı bilmiyorsa ekran doğrudan değişir.
    // Hızlı kaydıranda yeni geçiş öncekini keser: ekran yine değişir, yalnızca `ready` sözü düşer. Asıl hata öbür sözlerden duyulur.
    if (document.startViewTransition) document.startViewTransition(change).ready.catch(() => undefined);
    else change();
  }, []);
  useAsked('durak', turn);
  useLayoutEffect(() => {
    if (stops[first]!.answered) answer(true);
  }, []);
  const Screen = screens[stops[at]!.screen];
  return <div inert>{Screen && <Screen />}</div>;
}
show('child', <Phone />);
