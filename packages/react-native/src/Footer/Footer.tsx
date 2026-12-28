import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import type { FooterGroup, FooterProps as CoreFooterProps } from '@ds/core';
import type { Tokens } from '@ds/tokens/native';
import { Grid } from '../Grid/Grid.tsx';
import { Heading } from '../Heading/Heading.tsx';
import { Link } from '../Link/Link.tsx';
import { Logo } from '../Logo/Logo.tsx';
import { Surface } from '../Surface/Surface.tsx';
import { TokensContext, useTokens } from '../AppProvider/context.ts';
import { useAdultOnly } from '../internal/adult-only.ts';
import { RowContext, useAtLeast, useRowItem } from '../internal/container.tsx';
import type { NativeProps } from '../internal/native-props.ts';
import { fromTokens } from '../internal/styles.ts';
import { textScale } from '../internal/text-scale.ts';

export interface FooterProps extends CoreFooterProps, NativeProps {}

/** Öbekler kendi sütun genişliğini ve ince bağlantı yazısını kullanır. */
const groupTokens = fromTokens((t: Tokens): Tokens => ({ ...t, grid: { ...t.grid, item: { ...t.grid.item, sm: t.footer.group } }, link: { ...t.link, type: t.footer.link } }));

export function Footer({ testID, style, ref, ...content }: FooterProps) {
  useAdultOnly('Footer');
  return (
    <Surface ref={ref} testID={testID} style={style} tone="calm" padding="none">
      <Content {...content} />
    </Surface>
  );
}

/** Yüzeyin içinde durur: genişliği ve renkleri ondan okur. */
function Content({ groups = [], legal, children, logo }: CoreFooterProps) {
  const t = useTokens();
  const wide = useAtLeast('lg');
  const { fontScale } = useWindowDimensions();
  const token = t.footer;
  // Yazı büyüyünce istediği yer de büyür: hak satırı seçimlerin yanında ince bir sütuna dönmez.
  const least = token.legal.basis * Math.max(1, textScale(token.legal.type.fontSize, fontScale));
  const linked = groups.length > 0;
  // Geniş kapta logo yan sütunda, öbekler onun yanında durur. Logo yoksa sütun da yoktur.
  const beside = wide && linked && logo;
  const block = token.padding.block;
  const inline = token.padding.inline[wide ? 'wide' : 'narrow'];
  const extra = children && (
    <View key="extra" style={[styles.extra, { gap: t.space.sm }, !beside && styles.whole]}>
      <RowContext value>{children}</RowContext>
    </View>
  );
  // Hak satırı seçimlerin son yazısıyla aynı çizgide durur.
  const words = legal && (
    <Text key="legal" style={[token.legal.type, styles.legal, { color: t.text.default, flexBasis: least }, beside && children ? { marginBottom: (t.size.control.md - token.legal.type.lineHeight) / 2 } : undefined]}>
      {legal}
    </Text>
  );
  return (
    <View style={[styles.body, { gap: beside ? 0 : token.gap, maxWidth: token.width, paddingVertical: block, paddingHorizontal: inline }, beside && styles.row]}>
      {logo && (
        <View style={beside && { width: token.side + token.gap }}>
          <Logo />
        </View>
      )}
      <View style={[{ gap: token.gap }, beside && styles.rest]}>
        {linked && (
          <TokensContext value={groupTokens(t)}>
            <Grid itemWidth="sm" gap="lg">
              {groups.map((group) => (
                <Group key={group.title} {...group} />
              ))}
            </Grid>
          </TokensContext>
        )}
        {(children || legal) && (
          <View style={[styles.end, { rowGap: t.space.md }, beside && styles.endBeside]}>
            {/* Hak satırı solda, seçim sağdadır. Sığmazlarsa seçim üst satıra çıkar ve sütunların hizasında başlar. */}
            {beside ? [words, extra] : [extra, words]}
          </View>
        )}
      </View>
    </View>
  );
}

function Group({ title, links }: FooterGroup) {
  const t = useTokens();
  const rowItem = useRowItem();
  return (
    <View style={[{ gap: t.footer.titleGap }, rowItem]}>
      <RowContext value={false}>
        <Heading level={2} size="card">
          {title}
        </Heading>
        <View role="list" aria-label={title} style={{ gap: t.footer.linkGap }}>
          {links.map(({ label, ...link }) => (
            <View key={label} role="listitem">
              {/* Üç harften kısa ad da parmağa göredir. */}
              <Link {...link} standalone style={{ minWidth: t.size.touch }}>
                {label}
              </Link>
            </View>
          ))}
        </View>
      </RowContext>
    </View>
  );
}

const styles = StyleSheet.create({
  body: { width: '100%', alignSelf: 'center' },
  row: { flexDirection: 'row' },
  rest: { flexGrow: 1, flexShrink: 1, width: '0%', justifyContent: 'space-between' },
  end: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'flex-end' },
  endBeside: { flexWrap: 'wrap-reverse', alignItems: 'flex-start' },
  extra: { flexDirection: 'row', flexWrap: 'wrap', maxWidth: '100%' },
  whole: { width: '100%' },
  // Daralabilseydi Yoga tabanını 0 sayar, yazı seçimlerin yanında tek harflik sütuna inerdi.
  legal: { flexGrow: 1, flexShrink: 0, maxWidth: '100%' },
});
