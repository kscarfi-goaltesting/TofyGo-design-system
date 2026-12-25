import { isValidElement } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { commonTexts, useMessages, type PageHeaderProps as CorePageHeaderProps } from '@ds/core';
import { ArrowLeftIcon } from '@ds/icons';
import { Heading } from '../Heading/Heading.tsx';
import { IconButton, type IconButtonProps } from '../IconButton/IconButton.tsx';
import { useTokens } from '../AppProvider/context.ts';
import { RowContext, useAtLeast } from '../internal/container.tsx';
import type { NativeProps } from '../internal/native-props.ts';

export interface PageHeaderProps extends CorePageHeaderProps, NativeProps {}

export function PageHeader({ title, description, onBack, backLabel, action, size = 'md', testID, style, ref }: PageHeaderProps) {
  const t = useTokens();
  const messages = useMessages(commonTexts);
  const wide = useAtLeast('lg');
  const token = t.pageHeader;
  const kind = size === 'lg' ? 'display' : 'title';
  const firstLine = t.type[kind][wide ? 'wide' : 'narrow'].lineHeight;
  // Geri butonu ve sağdaki iş başlığın ilk satırının ortasındadır; başlık iki satıra inince yerlerinden oynamazlar.
  const overhang = (token.control - firstLine) / 2;
  // Eksi pay içteki kutudadır: Yoga, bölünebilen satırın kendi çocuğunda onu yer hesabına katmaz.
  const beside = [styles.beside, { minHeight: token.control, marginVertical: -overhang }];
  // Zeminsiz ikon butonunun kutusu değil ikonu sayfanın kenarıyla hizalanır, geri okundaki gibi.
  const bare = isValidElement<IconButtonProps>(action) && action.type === IconButton && (action.props.variant ?? 'quiet') === 'quiet';
  return (
    <View ref={ref} testID={testID} style={[styles.header, { gap: token.actionGap, paddingVertical: Math.max(0, overhang) }, style]}>
      {onBack && (
        <View style={[styles.fixed, { marginLeft: -token.pull, marginRight: token.gap - token.actionGap }]}>
          <View style={beside}>
            <IconButton icon={ArrowLeftIcon} label={backLabel ?? messages.back} size="md" moment="back" onPress={onBack} />
          </View>
        </View>
      )}
      <View style={[styles.text, { flexBasis: token.textBasis }]}>
        <RowContext value={false}>
          <Heading level={1} size={kind}>
            {title}
          </Heading>
          {description && <Text style={[token.description, { marginTop: token.descriptionGap, maxWidth: t.measure, color: token.text }]}>{description}</Text>}
        </RowContext>
      </View>
      {action && (
        // Alt satıra inen ikon da sağ kenarda kalır.
        <View style={[styles.fixed, bare ? { marginLeft: 'auto', marginRight: -token.pull } : styles.action]}>
          <View style={beside}>
            <RowContext value>{action}</RowContext>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'flex-start' },
  fixed: { flexShrink: 0 },
  beside: { flexDirection: 'row', alignItems: 'center' },
  // Yazısı başlık satırından uzun buton kabı aşmaz, kendi içinde ikinci satıra iner.
  action: { maxWidth: '100%' },
  // Daralabilseydi Yoga tabanını 0 sayar, sığmayan iş alta inmek yerine başlığı ezerdi.
  text: { flexGrow: 1, flexShrink: 0, maxWidth: '100%' },
});
