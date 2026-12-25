import type { ReactNode, Ref } from 'react';
import { commonTexts, useMessages } from '@ds/core';
import { Button } from '../Button/Button.tsx';

export interface PanelFootProps {
  /** Seçimin durumu: kaç seçildi, sırada ne var. */
  children?: ReactNode;
  /** Verilmezse silinecek bir şey yoktur, buton çıkmaz. */
  onClear?: (() => void) | false | undefined;
  /** Silme butonunun yazısı, "Temizle" yetmiyorsa. */
  clear?: string | undefined;
  /** Dar pencerede paneli kapatan buton. */
  onDone?: (() => void) | false | undefined;
  done?: Ref<HTMLButtonElement> | undefined;
}

/** Seçimi hemen uygulanan panelin altı: MultiSelect, DateRangePicker ve FilterBar. */
export function PanelFoot({ children, onClear, clear, onDone, done }: PanelFootProps) {
  const common = useMessages(commonTexts);
  return (
    <div className="ds-panel-foot">
      {children}
      {onClear && (
        <Button variant="quiet" size="sm" onPress={onClear} className="ds-panel-foot__clear">
          {clear ?? common.clear}
        </Button>
      )}
      {onDone && (
        <Button ref={done} fullWidth onPress={onDone}>
          {common.done}
        </Button>
      )}
    </div>
  );
}
