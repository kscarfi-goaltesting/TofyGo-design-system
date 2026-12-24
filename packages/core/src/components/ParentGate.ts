import type { GateQuestion } from '../logic/parent-gate.ts';
import type { CommonProps } from './shared.ts';

/** Yetişkinin geçtiği kapı. Mağaza, dış bağlantı ve ayarların önünde durur. */
export interface ParentGateProps extends CommonProps {
  /** Açık mı? Verilirse siz yönetirsiniz. */
  open: boolean;
  /** Açılınca `true`, kapanınca `false` ile çalışır. */
  onOpenChange: (open: boolean) => void;
  /** Soru doğru yanıtlanınca. */
  onPass: () => void;
  /** Kapının arkasında ne var: "Settings are for grown-ups." */
  description?: string | undefined;
  /** Testte sabit soru verilir. */
  createQuestion?: (() => GateQuestion) | undefined;
}
