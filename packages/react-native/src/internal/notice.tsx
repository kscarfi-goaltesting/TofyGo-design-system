import { Children, isValidElement, type ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { AlertTexts, commonTexts, useMessages, type MessageTone, type MessageVariant } from '@ds/core';
import { CheckCircleIcon, CloseIcon, InfoIcon, NotYetIcon, WarningIcon, type IconData } from '@ds/icons';
import { overrideColors, type Tokens } from '@ds/tokens/native';
import { Icon } from '../Icon/Icon.tsx';
import { IconButton } from '../IconButton/IconButton.tsx';
import { TokensContext, useTokens } from '../AppProvider/context.ts';
import { useAdultOnly } from './adult-only.ts';
import { restOfRow, useAtLeast } from './container.tsx';
import { InkContext } from './ink.ts';
import { BesideLine } from './line-box.tsx';
import { Lit, useLitTokens } from './lit.tsx';
import { useMoves } from './moving.tsx';
import { useTight } from './room.tsx';
import { fromTokens } from './styles.ts';
import { useTextScale } from './text-scale.ts';
import { useWordWidth, wordOrBelow } from './word-width.ts';

export type NoticeTone = MessageTone | 'neutral';

const icons: Partial<Record<NoticeTone, IconData>> = { info: InfoIcon, correct: CheckCircleIcon, 'not-yet': NotYetIcon, danger: WarningIcon };

/** Kutunun zemini sessiz butonun basılı tonuyla aynıdır; içindeki buton bir ton koyusuna basar. */
const insideTokens = fromTokens((t: Tokens) => overrideColors(t, { 'fill.neutral.default': t.fill.neutral.pressed }));
/** Kırmızı kutunun kendi yazı rengi vardır. */
const dangerTokens = fromTokens((t: Tokens) => overrideColors(insideTokens(t), { 'text.default': t.text.onDangerSubtle, 'border.soft': t.notice.tint.danger.edge }));
/** Renkli kutuda sessiz butonun kenarı kutununkiyle aynıdır: soluk kenar renkli zeminde kaybolur. */
const tintTokens = {
  info: fromTokens((t: Tokens) => overrideColors(insideTokens(t), { 'border.soft': t.notice.tint.info.edge })),
  correct: fromTokens((t: Tokens) => overrideColors(insideTokens(t), { 'border.soft': t.notice.tint.correct.edge })),
  notYet: fromTokens((t: Tokens) => overrideColors(insideTokens(t), { 'border.soft': t.notice.tint.notYet.edge })),
  danger: dangerTokens,
};

/** Sonucun zemini her temada ışıklıdır: koyu temada da açık temanın renklerini taşır. */
const isResult = (tone: NoticeTone) => tone === 'correct' || tone === 'not-yet';
const keyOf = <T extends NoticeTone>(tone: T) => (tone === 'not-yet' ? 'notYet' : tone) as Exclude<T, 'not-yet'> | 'notYet';
/** Kutunun tonu zemine de geçiyor mu? `danger` her zaman renklidir, öbürleri istenince. */
const tintOf = (tone: NoticeTone, variant: MessageVariant = 'neutral') => (tone === 'danger' || (variant === 'tinted' && tone !== 'neutral') ? tone : null);

/** Kutunun rengi: renkli kutunun zemini ve kenarı, süre çizgisinin tonu. Renkli olmayan kutu kendi zeminini korur. */
export function useNoticeBox(tone: NoticeTone, variant?: MessageVariant) {
  const tint = tintOf(tone, variant);
  const { notice } = useLitTokens(tint !== null && isResult(tint));
  return {
    tint: tint && notice.tint[keyOf(tint) as 'info'],
    time: { color: tone === 'neutral' ? notice.timeFill : notice.tint[keyOf(tone) as 'info'].edge, height: notice.timeHeight },
  };
}

export interface NoticeProps {
  tone: NoticeTone;
  variant?: MessageVariant | undefined;
  icon?: IconData | undefined;
  title: string;
  children?: ReactNode;
  action?: ReactNode;
  onClose?: (() => void) | undefined;
  /** Satır içeriği kadar geniştir: Toast. Verilmezse kabını doldurur. */
  hug?: boolean | undefined;
  /** Sonradan geldi: ikonu bir kez oturur. */
  arrives?: boolean | undefined;
}

/**
 * Alert, Banner ve Toast'un ortak satırı. Zemini, köşesi ve yeri bileşenin kendisinindir.
 * Dar kapta eylem yazının altına iner ve onunla aynı hizada başlar, geniş kapta sağına geçer.
 */
export function Notice(props: NoticeProps) {
  const tint = tintOf(props.tone, props.variant);
  return (
    <Lit on={tint !== null && isResult(tint)}>
      <NoticeRow {...props} />
    </Lit>
  );
}

function NoticeRow({ tone, variant, icon = icons[tone], title, children, action, onClose, hug, arrives }: NoticeProps) {
  const messages = useMessages(AlertTexts);
  const common = useMessages(commonTexts);
  const t = useTokens();
  useAdultOnly('danger', tone === 'danger');
  const wide = useAtLeast('md');
  const token = t.notice;
  const { arriving } = useMoves('settle');
  const grown = useTextScale(token.type.title.lineHeight);
  // Sonucun yastığı her temada ışıklıdır.
  const lit = useLitTokens(isResult(tone)).notice;
  const tint = tintOf(tone, variant);
  const mark = tint ? lit.tint[keyOf(tint) as 'info'] : { cushion: lit.cushion[keyOf(tone) as 'info'], icon: lit.icon[keyOf(tone) as 'info'] };
  const inner = (tint ? tintTokens[keyOf(tint) as 'info'] : insideTokens)(t);
  const ink = inner.text.default;
  // İkon başlığın ilk satırıyla ortalanır. Satırdan uzunsa taşan yarısının payı üsttedir; yazı büyüyünce pay sıfıra iner.
  const lead = Math.max(0, (token.iconSize - token.type.title.lineHeight * grown) / 2);
  const parts = Children.toArray(children);
  const grow = hug ? styles.hug : styles.grow;
  const inline = parts.some((part) => typeof part === 'string' || typeof part === 'number');
  // En uzun kelime ikonun yanına sığmıyorsa yazı ikonun altına iner. İçeriği kadar geniş olan satır bunu ancak yerini bulunca bilir.
  const word = useWordWidth();
  const least = Math.max(word(title, token.type.title), ...parts.map((part) => word(part, token.type.text)));
  const { tight, probe } = useTight(least);
  const wraps = icon !== undefined && (!hug || tight);
  return (
    <TokensContext value={inner}>
      <InkContext value={ink}>
        <View style={[styles.row, { gap: token.gap }, wide && styles.middle]}>
          <View style={[grow, { gap: token.gap }, wide && [styles.row, styles.middle]]}>
            <View style={[styles.row, wraps && styles.wrap, { gap: token.gap, minHeight: token.iconSize, paddingTop: lead }, wide && grow]}>
              {icon && (
                <BesideLine type={token.type.title}>
                  <Animated.View style={[styles.icon, { width: token.iconSize, height: token.iconSize, borderRadius: t.radius.full, backgroundColor: mark.cushion }, arrives && arriving]}>
                    <InkContext value={mark.icon}>
                      <Icon icon={icon} tone="inherit" />
                    </InkContext>
                  </Animated.View>
                </BesideLine>
              )}
              <View style={[wraps ? wordOrBelow(least) : grow, { gap: token.textGap, maxWidth: t.measure }]}>
                {hug && probe}
                <Text aria-label={tone === 'neutral' ? undefined : `${messages[tone]}: ${title}`} style={[token.type.title, { color: ink }]}>
                  {title}
                </Text>
                {parts.length > 0 && (inline ? <Text style={[token.type.text, { color: ink }]}>{children}</Text> : <View>{children}</View>)}
              </View>
            </View>
            {/* Buton yazının hizasından başlar. Sığmazsa daralan bu girintidir, butonun kelimesi değil. */}
            {action && (
              <View style={[styles.action, wide && styles.whole]}>
                {!wide && icon && <View style={{ flexShrink: 1, width: token.iconSize + token.gap }} />}
                <View style={styles.whole}>{action}</View>
              </View>
            )}
          </View>
          {/* Kapatma butonunun boşluğu dokunma alanıdır: işareti kutunun iç kenarında dursun diye kutusu dışarı taşar, yazıdan yer almaz. */}
          {onClose && <IconButton icon={CloseIcon} label={common.close} size="sm" onPress={onClose} style={{ marginEnd: (t.size.icon.sm - t.button.height.sm) / 2 }} />}
        </View>
      </InkContext>
    </TokensContext>
  );
}

/** Haberin ekran okuyucuya söylenen hâli: "Done: Report saved. Open it from the class page." */
export function useNoticeText(tone: NoticeTone, title: string, details?: ReactNode): string {
  const messages = useMessages(AlertTexts);
  const start = tone === 'neutral' ? title : `${messages[tone]}: ${title}`;
  const rest = textOf(details).trim();
  return rest ? `${start}${/[.!?…]$/.test(start) ? '' : '.'} ${rest}` : start;
}

/** Çizilen parçaların içindeki yazı. */
const textOf = (node: ReactNode): string => {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(textOf).join('');
  return isValidElement<{ children?: ReactNode }>(node) ? textOf(node.props.children) : '';
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'flex-start' },
  wrap: { flexWrap: 'wrap' },
  middle: { alignItems: 'center' },
  grow: restOfRow,
  hug: { flexShrink: 1 },
  icon: { flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  action: { flexDirection: 'row' },
  whole: { flexShrink: 0, maxWidth: '100%' },
});
