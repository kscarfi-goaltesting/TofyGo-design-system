import { isValidElement } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useMessages, type PageHeaderProps as CorePageHeaderProps } from '@tofygo/core';
import { ArrowLeftIcon } from '@tofygo/icons';
import { Heading } from '../Heading/Heading.tsx';
import { IconButton, type IconButtonProps } from '../IconButton/IconButton.tsx';
import { useTokens } from '../TofyProvider/context.ts';
import { RowContext, useAtLeast } from '../internal/container.tsx';
import type { NativeProps } from '../internal/native-props.ts';

export interface PageHeaderProps extends CorePageHeaderProps, NativeProps {}

export function PageHeader({ title, description, onBack, backLabel, action, size = 'md', testID, style, ref }: PageHeaderProps) {
  const t = useTokens();
  const messages = useMessages();
  const wide = useAtLeast('lg');
  const token = t.pageHeader;
  const kind = size === 'lg' ? 'display' : 'title';
  const firstLine = t.type[kind][wide ? 'wide' : 'narrow'].lineHeight;
  // Geri butonu ve sağdaki iş başlığın ilk satırının ortasındadır; başlık iki satıra inince yerlerinden oynamazlar.
  // Kutuları ilk satırın boyundadır, butonlar iki yana eşit taşar. Eksi pay olmaz: Yoga onu bölünebilen satırda saymaz.
  const beside = [styles.beside, { height: firstLine }];
  // Zeminsiz ikon butonunun kutusu değil ikonu sayfanın kenarıyla hizalanır, geri okundaki gibi.
  const bare = isValidElement<IconButtonProps>(action) && action.type === IconButton && (action.props.variant ?? 'quiet') === 'quiet';
  return (
    <View ref={ref} testID={testID} style={[styles.header, { gap: token.actionGap, paddingVertical: Math.max(0, (token.control - firstLine) / 2) }, style]}>
      {onBack && (
        <View style={[beside, { marginLeft: -token.pull, marginRight: token.gap - token.actionGap }]}>
          <IconButton icon={ArrowLeftIcon} label={backLabel ?? messages.common.back} size="md" sound="back" onPress={onBack} />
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
        <View style={[beside, bare && { marginRight: -token.pull }]}>
          <RowContext value>{action}</RowContext>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'flex-start' },
  beside: { flexShrink: 0, flexDirection: 'row', alignItems: 'center' },
  text: { flexGrow: 1, flexShrink: 1, minWidth: 0 },
});
