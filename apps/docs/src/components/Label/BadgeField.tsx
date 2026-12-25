import type { FieldStatus } from '@ds/core';
import { FieldMessage, HintText, Label, Stack } from '@ds/ui';
import { useId, useState } from 'react';
import { BadgePicker } from './BadgePicker.tsx';

export interface BadgeFieldProps {
  label: string;
  optional?: boolean;
  hint?: string;
  /** Rozet seçilince kalkar. */
  message?: string;
  status?: FieldStatus;
  badge?: string | null;
}

/** Üç parçayla kurulan alan: ad, açıklama, uygulamanın kendi kontrolü, sonuç. Kontrol öbür üçünü `aria-*` ile gösterir. */
export function BadgeField({ label, optional = false, hint, message, status = 'default', badge = 'leaf' }: BadgeFieldProps) {
  const id = useId();
  const [picked, setPicked] = useState(badge);
  const answered = picked !== badge;
  return (
    <Stack gap="xs" align="stretch">
      <Label id={`${id}-label`} optional={optional}>
        {label}
      </Label>
      {hint && <HintText id={`${id}-hint`}>{hint}</HintText>}
      <BadgePicker aria-labelledby={`${id}-label`} aria-describedby={hint ? `${id}-hint ${id}-message` : `${id}-message`} value={picked} onChange={setPicked} />
      <FieldMessage id={`${id}-message`} status={status}>
        {answered ? undefined : message}
      </FieldMessage>
    </Stack>
  );
}
