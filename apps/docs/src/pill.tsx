import { ControlGroupContext } from '@ds/core';
import type { ComponentType } from 'react';

/** Hikâyenin tamamını hap biçimde çizer: genel bakıştaki her boy, çeşit ve durum bir kez de böyle görülür. */
export const inPill = (Story: ComponentType) => (
  <ControlGroupContext value={{ shape: 'pill' }}>
    <Story />
  </ControlGroupContext>
);
