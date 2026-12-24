import { Activity, useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { useTabs, type TabItem, type TabsProps as CoreTabsProps } from '@tofygo/core';
import { Icon } from '../Icon/Icon.tsx';
import { Text } from '../Text/Text.tsx';
import { useEffects } from '../TofyProvider/context.ts';
import { chain } from '../internal/chain.ts';
import { cx } from '../internal/cx.ts';
import { useEdges } from '../internal/edges.ts';
import { usePress } from '../internal/press.ts';
import { useReducedMotion } from '../internal/reduced-motion.ts';
import { useMergedRef } from '../internal/refs.ts';
import { useRoving } from '../internal/roving.ts';
import { Slide } from '../internal/slide.tsx';
import type { WebProps } from '../internal/web-props.ts';

export interface TabsProps extends CoreTabsProps, WebProps<HTMLDivElement> {}

interface TabProps {
  tab: TabItem;
  id: string;
  panel: string;
  selected: boolean;
  /** Ok tuşuyla gelen odak da seçer. */
  onSelect: () => void;
  roving: ReturnType<ReturnType<typeof useRoving>['item']>;
}

function Tab({ tab: { label, icon, disabled }, id, panel, selected, onSelect, roving }: TabProps) {
  const { props, presses } = usePress({ onPress: onSelect, inactive: disabled, sound: null, haptic: null });
  return (
    <button
      {...props}
      ref={useMergedRef(props.ref, roving.ref)}
      type="button"
      role="tab"
      id={id}
      tabIndex={roving.tabIndex}
      onFocus={chain(roving.onFocus, () => !disabled && onSelect())}
      aria-selected={selected}
      aria-controls={selected ? panel : undefined}
      aria-disabled={disabled || undefined}
      data-selected={selected || undefined}
      data-disabled={disabled || undefined}
      className="tg-tabs__tab tg-press"
    >
      {icon && <Icon icon={icon} tone="inherit" playKey={presses} className="tg-tabs__icon" />}
      <span className="tg-tabs__label">{label}</span>
      <span className="tg-tabs__place" data-slide="" />
    </button>
  );
}

const reachable = 'a[href], button, input, select, textarea, [tabindex="0"]';

/** İçinde Tab ile gidilecek bir şey yoksa panelin kendisi duraktır: klavyeyle gelen içeriği atlamaz. */
function Panel({ id, tab, entering, children }: { id: string; tab: string; entering: boolean; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const [stop, setStop] = useState(false);
  useLayoutEffect(() => {
    setStop(!root.current?.querySelector(reachable));
  }, [children]);
  return (
    <div ref={root} id={id} role="tabpanel" aria-labelledby={tab} tabIndex={stop ? 0 : undefined} className="tg-tabs__panel" data-entering={entering || undefined}>
      {typeof children === 'string' ? <Text>{children}</Text> : children}
    </div>
  );
}

export function Tabs({ label, tabs, value, defaultValue, onChange, size = 'md', testID, className, id, ref }: TabsProps) {
  const root = useId();
  const effects = useEffects();
  const reduced = useReducedMotion();
  const { active, select, isSeen, hasMoved } = useTabs({ tabs, value, defaultValue, onChange });
  const at = tabs.findIndex((tab) => tab.id === active);
  const roving = useRoving({ count: tabs.length, isDisabled: (index) => Boolean(tabs[index]?.disabled), loop: true, at });
  const view = useRef<HTMLDivElement>(null);
  const edges = useEdges(view, 'horizontal');

  // Seçilen sekme görünür yere kayar, komşuları da görünsün diye ortaya.
  const shown = useRef<string>(undefined);
  useEffect(() => {
    const box = view.current;
    const tab = box?.querySelector<HTMLElement>('[data-selected]');
    if (!box || !tab) return;
    box.scrollTo({ left: tab.offsetLeft - (box.clientWidth - tab.offsetWidth) / 2, behavior: shown.current === undefined || reduced ? 'auto' : 'smooth' });
    shown.current = active;
  }, [active, reduced]);

  const choose = (tab: TabItem) => {
    if (tab.id === active) return;
    effects.sound('select');
    effects.haptic('tap');
    select(tab.id);
  };
  return (
    <div ref={ref} id={id} className={cx('tg-tabs', className)} data-size={size} data-testid={testID}>
      <div className="tg-tabs__bar">
        <div ref={view} className="tg-tabs__view" onScroll={edges.measure}>
          <div role="tablist" aria-label={label} className="tg-tabs__list" onKeyDown={roving.onKeyDown}>
            <Slide at={active} className="tg-tabs__mark" />
            {tabs.map((tab, index) => (
              <Tab key={tab.id} tab={tab} id={`${root}tab${index}`} panel={`${root}panel${index}`} selected={tab.id === active} onSelect={() => choose(tab)} roving={roving.item(index)} />
            ))}
          </div>
        </div>
        <span className="tg-tabs__edge" data-at="start" data-visible={edges.before || undefined} />
        <span className="tg-tabs__edge" data-at="end" data-visible={edges.after || undefined} />
      </div>
      {tabs.map(
        (tab, index) =>
          isSeen(tab.id) && (
            <Activity key={tab.id} mode={tab.id === active ? 'visible' : 'hidden'}>
              <Panel id={`${root}panel${index}`} tab={`${root}tab${index}`} entering={hasMoved}>
                {tab.content}
              </Panel>
            </Activity>
          ),
      )}
    </div>
  );
}
