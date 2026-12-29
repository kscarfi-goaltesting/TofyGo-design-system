import { isValidElement, useState } from 'react';
import { StyleSheet, Text, View, type LayoutChangeEvent } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import { hasCharacter } from '@ds/brand';
import { commonTexts, useMessages, type PageHeaderProps as CorePageHeaderProps } from '@ds/core';
import { ArrowLeftIcon } from '@ds/icons';
import { Heading } from '../Heading/Heading.tsx';
import { IconButton, type IconButtonProps } from '../IconButton/IconButton.tsx';
import { useTokens } from '../AppProvider/context.ts';
import { RowContext, useAtLeast } from '../internal/container.tsx';
import type { NativeProps } from '../internal/native-props.ts';
import { useGround, usePin } from '../internal/pinned.tsx';
import { useMergedRef } from '../internal/refs.ts';
import { useTextScale } from '../internal/text-scale.ts';
import { withMotion } from '../internal/with-motion.ts';

export interface PageHeaderProps extends CorePageHeaderProps, NativeProps {}

export function PageHeader({ title, description, onBack, backLabel, action, character, sticky: asked = false, note, size = 'md', testID, style, ref }: PageHeaderProps) {
  const t = useTokens();
  const messages = useMessages(commonTexts);
  const roomy = useAtLeast('md');
  const token = t.pageHeader;
  const kind = size === 'lg' ? 'display' : 'title';
  // Basamağı içindeki `Heading` ile aynıdır.
  const wide = useAtLeast(kind === 'display' ? 'md' : 'lg');
  const { fontSize, lineHeight } = t.type[kind][wide ? 'wide' : 'narrow'];
  // Büyük yazıda satır da büyür: buton yine onun ortasındadır.
  const firstLine = lineHeight * useTextScale(fontSize);
  // Geri butonu ve sağdaki iş başlığın ilk satırının ortasındadır; başlık iki satıra inince yerlerinden oynamazlar.
  const overhang = (token.control - firstLine) / 2;
  // Eksi pay içteki kutudadır: Yoga, bölünebilen satırın kendi çocuğunda onu yer hesabına katmaz.
  const beside = [styles.beside, { minHeight: token.control, marginVertical: -overhang }];
  // Zeminsiz ikon butonunun kutusu değil ikonu sayfanın kenarıyla hizalanır, geri okundaki gibi.
  const bare = isValidElement<IconButtonProps>(action) && action.type === IconButton && (action.props.variant ?? 'quiet') === 'quiet';
  const accompanied = !!character && hasCharacter;
  // Karakter ince şeride sığmaz: onunla duran başlık sayfayla kayar.
  const sticky = asked && !accompanied;
  // Yapışınca ekranın üstünde başlığın satırı ve sağdaki iş kalır, açıklama gider.
  const around = Math.max(0, overhang);
  const [line, setLine] = useState(firstLine);
  const strip = Math.max(token.control, line + 2 * around) + 2 * token.strip;
  // Dar kapta iş başlığın altına iner. Şerit onu taşıyamaz: o zaman başlık da yapışmaz.
  const [isBelow, setBelow] = useState(false);
  const pin = usePin('strip', sticky && !(action && isBelow), { covers: strip, above: token.strip });
  const ground = useGround(token.fill);
  const ring = t.offset.focus + t.lineWidth.focus;
  const { fade } = t.motion;
  const noteShown = useAnimatedStyle(() => ({ opacity: withMotion(pin.stuck.value ? 1 : 0, fade) }));
  const descriptionShown = useAnimatedStyle(() => ({ opacity: withMotion(pin.stuck.value ? 0 : 1, fade) }));
  const box = [styles.header, { gap: token.actionGap, paddingVertical: around }];
  const heading = (
    <Heading level={1} size={kind}>
      {title}
    </Heading>
  );
  const about = description && <Text style={[token.description, { marginTop: token.descriptionGap, maxWidth: t.measure, color: token.text }]}>{description}</Text>;
  const merged = useMergedRef(ref, pin.ref);
  return (
    // Dokunuş, görünmeyen açıklamanın yerinden altındaki içeriğe geçer.
    <Animated.View ref={merged} testID={testID} {...(sticky && { onLayout: pin.onLayout, onFocus: pin.onFocus })} style={[...box, sticky && styles.sticky, sticky && pin.slide, accompanied && styles.accompanied, style]}>
      {pin.holds && <View testID="strip" style={[styles.ground, { top: -token.strip, left: -ring, right: -ring, height: strip, backgroundColor: ground }]} />}
      {onBack && (
        <View style={[styles.fixed, { marginLeft: -token.pull, marginRight: token.gap - token.actionGap }]}>
          <View style={beside}>
            <IconButton icon={ArrowLeftIcon} label={backLabel ?? messages.back} size="md" moment="back" onPress={onBack} />
          </View>
        </View>
      )}
      <View style={[styles.text, { flexBasis: token.textBasis }, accompanied && [styles.yielding, { minWidth: token.textBasis }, !onBack && styles.centered]]}>
        <RowContext value={false}>
          {sticky ? (
            <>
              <View onLayout={({ nativeEvent }) => setLine(nativeEvent.layout.height)} style={[styles.line, { gap: token.actionGap }]}>
                <View style={styles.title}>{heading}</View>
                {note !== undefined && roomy && (
                  <Animated.View aria-hidden style={[styles.note, noteShown]}>
                    <Text style={[token.description, { color: token.text }]}>{note}</Text>
                  </Animated.View>
                )}
              </View>
              {about && <Animated.View style={[styles.passing, descriptionShown]}>{about}</Animated.View>}
            </>
          ) : (
            <>
              {heading}
              {about}
            </>
          )}
        </RowContext>
      </View>
      {action && (
        // Alt satıra inen ikon da sağ kenarda kalır.
        <View
          testID="action"
          {...(sticky && { onLayout: ({ nativeEvent }: LayoutChangeEvent) => setBelow(nativeEvent.layout.y > firstLine) })}
          style={[styles.fixed, bare ? { marginLeft: 'auto', marginRight: -token.pull } : styles.action]}
        >
          <View style={beside}>
            <RowContext value>{action}</RowContext>
          </View>
        </View>
      )}
      {/* Alttaki parçanın kenarına basar. Satırı uzatmaz: başı ekranın üst payına, ayağı bölümlerin arasındaki boşluğa uzanır. */}
      {accompanied && <View style={[styles.character, { maxWidth: token.character[roomy ? 'wide' : 'narrow'], marginTop: -token.headroom, marginBottom: -(token.ground + around) }]}>{character}</View>}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'flex-start' },
  sticky: { zIndex: 1, pointerEvents: 'box-none' },
  ground: { position: 'absolute', pointerEvents: 'none' },
  line: { flexDirection: 'row', alignItems: 'baseline' },
  title: { flexShrink: 1 },
  note: { flexGrow: 1, flexShrink: 1, width: '0%', pointerEvents: 'none' },
  passing: { pointerEvents: 'none' },
  fixed: { flexShrink: 0 },
  beside: { flexDirection: 'row', alignItems: 'center' },
  // Yazısı başlık satırından uzun buton kabı aşmaz, kendi içinde ikinci satıra iner.
  action: { maxWidth: '100%' },
  // Daralabilseydi Yoga tabanını 0 sayar, sığmayan iş alta inmek yerine başlığı ezerdi.
  text: { flexGrow: 1, flexShrink: 0, maxWidth: '100%' },
  accompanied: { flexWrap: 'nowrap' },
  yielding: { flexShrink: 1 },
  // Geri butonu yoksa yazı karakterin boyuna ortalanır.
  centered: { alignSelf: 'center' },
  character: { flexShrink: 1, alignSelf: 'flex-end' },
});
