import type { CommonProps, TextContent } from './shared.ts';

/** Alanın adı. Hazır alanların etiketi içindedir; bu parça kendi alanını kuran içindir, hazır alanla aynı görünür. */
export interface LabelProps extends CommonProps {
  /** Alanın adı: "Class color". */
  children: TextContent;
  /** Etiketin kimliği. Kontrol onu `aria-labelledby` ile gösterir. */
  id?: string | undefined;
  /** Yalnızca web: kontrolün kimliği. Etikete basınca kontrol odaklanır. */
  htmlFor?: string | undefined;
  /** Boş bırakılabiliyorsa yanına "optional" yazar. */
  optional?: boolean | undefined;
}
