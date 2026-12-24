import { useEffect, useEffectEvent, useId, useLayoutEffect, useRef, useState } from 'react';
import { ChevronDownIcon } from '@tofygo/icons';
import { Icon } from '../Icon/Icon.tsx';

/**
 * Açılıp kapanan bölümün butonu ve içeriği: Accordion ve Collapsible.
 * Kapalı içerik sayfada aranınca bulunur: tarayıcı `beforematch` ile haber verir, bölüm açılır.
 */
export function useSection(isOpen: boolean, toggle: () => void) {
  const id = useId();
  const panel = useRef<HTMLDivElement>(null);
  // Ekranla birlikte açık gelen bölüm belirmez, sonradan açılan belirir.
  const [last, setLast] = useState({ isOpen, moved: false });
  if (last.isOpen !== isOpen) setLast({ isOpen, moved: true });

  // React `hidden` değerini yalnızca açık ya da kapalı diye yazar.
  useLayoutEffect(() => {
    if (!isOpen) panel.current?.setAttribute('hidden', 'until-found');
  }, [isOpen]);
  const found = useEffectEvent(toggle);
  useEffect(() => {
    const node = panel.current;
    const open = () => found();
    node?.addEventListener('beforematch', open);
    return () => node?.removeEventListener('beforematch', open);
  }, []);

  return {
    trigger: { id: `${id}button`, type: 'button', 'aria-expanded': isOpen, 'aria-controls': `${id}panel` } as const,
    panel: { ref: panel, id: `${id}panel`, role: 'group', 'aria-labelledby': `${id}button`, hidden: !isOpen, 'data-entering': (isOpen && last.moved) || undefined } as const,
  };
}

/** Kapalıyken aşağıyı, açıkken yukarıyı gösteren ok. `aria-expanded` taşıyan butonun içindedir. */
export const SectionArrow = () => <Icon icon={ChevronDownIcon} tone="inherit" className="tg-section__arrow" />;
