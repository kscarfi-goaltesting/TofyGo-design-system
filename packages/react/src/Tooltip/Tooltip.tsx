import { use, useCallback, useEffect, useEffectEvent, useId, useRef } from 'react';
import { I18nProvider } from 'react-aria-components/I18nProvider';
import { Tooltip as AriaTooltip, TooltipTriggerStateContext } from 'react-aria-components/Tooltip';
import { useTooltipTriggerState } from 'react-stately/useTooltipTriggerState';
import { timing, TooltipTexts, useLatest, useMessages, warnOnce, type TooltipProps as CoreTooltipProps } from '@ds/core';
import { InfoIcon } from '@ds/icons';
import { IconButton } from '../IconButton/IconButton.tsx';
import { cx } from '../internal/cx.ts';
import { listenAll } from '../internal/interrupt.ts';
import { useExitKey, useLayer } from '../internal/layer.ts';
import { PreviewContext } from '../internal/preview.ts';
import { useMergedRef } from '../internal/refs.ts';
import { TriggerProvider } from '../internal/trigger.tsx';
import type { WebProps } from '../internal/web-props.ts';

/** `className`, `id` ve `ref` açıklama balonunadır; butonunkiler `children` içindeki butona verilir. */
export interface TooltipProps extends CoreTooltipProps, WebProps<HTMLElement> {}

const watched = ['pointerenter', 'pointerleave', 'pointerdown', 'pointerup', 'pointercancel', 'focusin', 'focusout', 'click'] as const;

export function Tooltip({ content, children, label, placement = 'top', testID, className, id, ref }: TooltipProps) {
  const messages = useMessages(TooltipTexts);
  const layer = useLayer();
  const preview = use(PreviewContext);
  const state = useTooltipTriggerState({ delay: timing.tooltip });
  const button = useRef<HTMLElement>(null);
  const hold = useRef(0);
  /** Uzun basınca açıklama açıldı: parmak kalkınca butonun işi yapılmasın. */
  const held = useRef(false);
  const descriptionId = useId();

  const onButton = useLatest((event: Event) => {
    const touch = (event as PointerEvent).pointerType === 'touch';
    if (event.type !== 'pointerenter' && event.type !== 'focusin') window.clearTimeout(hold.current);
    switch (event.type) {
      case 'pointerenter':
        if (!touch) state.open();
        break;
      case 'pointerleave':
        // React balona girişi, tarayıcının butondan ayrılışından önce bildirir: balona geçen fare onu kapatmaz.
        if (!touch && !layer.ref.current?.contains((event as PointerEvent).relatedTarget as Node | null)) state.close();
        break;
      case 'pointerdown':
        held.current = false;
        // Buton bir iş yapıyorsa fareyle basınca açıklama çekilir, parmak basılı kalırsa açılır.
        if (children && !touch) state.close(true);
        if (children && touch)
          hold.current = window.setTimeout(() => {
            held.current = true;
            state.open(true);
          }, timing.tooltip);
        break;
      case 'focusin':
        if (button.current?.matches(':focus-visible')) state.open(true);
        break;
      case 'focusout':
        state.close(true);
        break;
      case 'click':
        if (!held.current) break;
        held.current = false;
        event.preventDefault();
        event.stopPropagation();
        break;
    }
  });
  // Bağ `ref` ile kurulur: içerideki buton başka bir butonla değişince React onu yeniden çağırır.
  const listen = useCallback((event: Event) => onButton.current(event), [onButton]);
  const attach = useCallback(
    (element: HTMLElement | null) => {
      for (const type of watched) {
        button.current?.removeEventListener(type, listen);
        element?.addEventListener(type, listen);
      }
      // Giden butonun açıklaması yenisinin üstünde kalmaz: odak ondan ayrılmış sayılır.
      if (button.current) listen(new Event('focusout'));
      button.current = element;
    },
    [listen],
  );
  useEffect(() => {
    if (!button.current) warnOnce('Tooltip', 'Tooltip bir butona ya da bağlantıya bağlanır. İçinde odaklanabilen bir marka öğesi yok.');
  }, []);

  const onDocument = useEffectEvent((event: Event) => {
    if ((event as KeyboardEvent).key === 'Escape') {
      // Yalnızca açıklama kapansın; içinde durduğu pencere açık kalsın.
      event.stopPropagation();
      state.close(true);
    }
    if (event.type === 'pointerdown' && !button.current?.contains(event.target as Node) && !layer.ref.current?.contains(event.target as Node)) state.close(true);
  });
  useEffect(() => {
    if (!state.isOpen) return;
    return listenAll(['keydown', 'pointerdown'], onDocument);
  }, [state.isOpen]);

  /** Bilgi butonunun tek işi açıklamadır. Fare zaten açmışsa basınca kapanmaz. */
  const toggle = () => (state.isOpen && !button.current?.matches(':hover') ? state.close(true) : state.open(true));
  const box = { ...layer.root, id, 'data-testid': testID, className: cx('ds-tooltip ds-scope', className) };
  const bubbleRef = useMergedRef(layer.ref, ref);
  const exitKey = useExitKey(state.isOpen, layer.ref);
  const trigger = (
    <>
      <TriggerProvider value={{ ref: attach, onPress: children ? undefined : toggle, props: { 'aria-describedby': descriptionId } }}>{children ?? <IconButton icon={InfoIcon} label={label ?? messages.label} size="sm" />}</TriggerProvider>
      {/* Açıklama ekran okuyucuya her zaman bağlıdır; görünmesini beklemez. */}
      <span id={descriptionId} className="ds-hidden">
        {content}
      </span>
    </>
  );
  if (preview) {
    const drawn = (
      <span {...box} ref={ref} aria-hidden="true" data-preview="">
        {content}
      </span>
    );
    return (
      <>
        {placement !== 'bottom' && drawn}
        {trigger}
        {placement === 'bottom' && drawn}
      </>
    );
  }
  return (
    <>
      {trigger}
      <I18nProvider locale={layer.locale}>
        <TooltipTriggerStateContext value={state}>
          <AriaTooltip key={exitKey} {...box} ref={bubbleRef} triggerRef={button} placement={placement} style={{ zIndex: 'var(--ds-layer-tooltip)' }}>
            {content}
          </AriaTooltip>
        </TooltipTriggerStateContext>
      </I18nProvider>
    </>
  );
}
