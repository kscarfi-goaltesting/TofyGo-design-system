import type { GateQuestion } from '../logic/parent-gate.ts';
import type { CommonProps } from './shared.ts';

/** Yetişkinin geçtiği kapı. Mağaza, dış bağlantı ve ayarların önünde durur. */
export interface ParentGateProps extends CommonProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Soru doğru yanıtlanınca. */
  onPass: () => void;
  /** Kapının arkasında ne var: "Settings are for grown-ups." */
  description?: string | undefined;
  /** Testte sabit soru verilir. */
  createQuestion?: (() => GateQuestion) | undefined;
}
