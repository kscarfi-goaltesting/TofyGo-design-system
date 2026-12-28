import type { CommonProps, TextContent } from './shared.ts';

/** Alanın kısa açıklaması. Kendi alanını kuran içindir; hazır alanda `description` kullanılır. */
export interface HintTextProps extends CommonProps {
  /** Doldurmadan önce bilinmesi gereken: "Parents see this color." */
  children: TextContent;
  /** Kimliği. Kontrol onu `aria-describedby` ile gösterir. */
  id?: string | undefined;
}
