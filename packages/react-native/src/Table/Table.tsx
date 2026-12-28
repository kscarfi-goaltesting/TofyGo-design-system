import { Fragment, useRef, useState, type ReactNode } from 'react';
import { StyleSheet, Text, useWindowDimensions, View, type LayoutChangeEvent, type TextStyle } from 'react-native';
import Animated from 'react-native-reanimated';
import { TableTexts, useFresh, useMessages, useTable, type TableColumn, type TableMark, type TableProps as CoreTableProps, type TableSize } from '@ds/core';
import { ArrowDownIcon, ArrowUpIcon, SortIcon } from '@ds/icons';
import type { Tokens } from '@ds/tokens/native';
import { Badge } from '../Badge/Badge.tsx';
import { Checkbox } from '../Checkbox/Checkbox.tsx';
import { Icon } from '../Icon/Icon.tsx';
import { IconButton } from '../IconButton/IconButton.tsx';
import { Select } from '../Select/Select.tsx';
import { Skeleton } from '../Skeleton/Skeleton.tsx';
import { TokensContext, useTokens } from '../AppProvider/context.ts';
import { useAnnounce, useLiveRegion } from '../internal/announce.ts';
import { ChoiceBox } from '../internal/choice.tsx';
import { RowContext, useContainer, useWideItem } from '../internal/container.tsx';
import { InkContext } from '../internal/ink.ts';
import { LineBox } from '../internal/line-box.tsx';
import { animate, fade, settleFrom } from '../internal/motion.ts';
import { MovingGroup, Passing, useLate, useMoves, useShuffle } from '../internal/moving.tsx';
import type { NativeProps } from '../internal/native-props.ts';
import { useGround, usePin } from '../internal/pinned.tsx';
import { PressBox } from '../internal/press.tsx';
import { StateLayer } from '../internal/StateLayer.tsx';
import { fromTokens } from '../internal/styles.ts';
import { textScale } from '../internal/text-scale.ts';
import { useWordWidth, wordOrBelow } from '../internal/word-width.ts';

export interface TableProps<Row> extends CoreTableProps<Row>, NativeProps {}

/** Beklerken çizilen satır sayısı. */
const WAITING = [0, 1, 2, 3];

/** Sıkı satırlar kartın kenarında kesilir. Odak halkası bu yüzden satırın içinde çizilir. */
const ringInside = fromTokens((t): Tokens => ({ ...t, offset: { ...t.offset, focus: -t.lineWidth.focus } }));

export function Table<Row>({ caption, hideCaption, empty, size = 'md', stickyHeader = false, narrow = 'cards', testID, style, ref, ...data }: TableProps<Row>) {
  const messages = useMessages(TableTexts);
  const t = useTokens();
  const token = t.table;
  const spoken = useRef(false);
  const { reached, width, onLayout } = useContainer();
  const wideItem = useWideItem();
  const table = useTable(data);
  const count = table.count > 0 ? messages.selected(table.count) : '';
  useAnnounce(table.news, spoken);
  const countRegion = useLiveRegion(count);
  const isNarrow = width === null ? !reached.includes('md') : width < token.narrow;
  const form = { ...data, table, size, caption };
  const Narrow = narrow === 'rows' ? Lines : Cards;
  return (
    <View ref={ref} testID={testID} onLayout={onLayout} style={[styles.root, { gap: token.gap }, wideItem, style]}>
      {(!hideCaption || count !== '') && (
        <View style={[styles.top, { gap: token.gap }]}>
          {!hideCaption && <Text style={[token.caption, { color: token.text }]}>{caption}</Text>}
          <Text {...countRegion} style={[t.type.helper, { color: token.soft }]}>
            {count}
          </Text>
        </View>
      )}
      {table.isEmpty ? (
        <View style={{ padding: token.padding, borderRadius: token.radius, backgroundColor: token.fill }}>
          <Value style={[token.type[size], { color: token.text }]}>{empty ?? messages.empty}</Value>
        </View>
      ) : isNarrow ? (
        <Narrow {...form} />
      ) : (
        // Hücredeki parçanın yatay yerini sütun verir.
        <RowContext value="aligned">
          <Rows {...form} stickyHeader={stickyHeader} />
        </RowContext>
      )}
    </View>
  );
}

interface FormProps<Row> extends Omit<CoreTableProps<Row>, 'narrow'> {
  table: ReturnType<typeof useTable<Row>>;
  size: TableSize;
}

/** Hücre yazıysa rengini ve boyunu tablodan alır; bileşense olduğu gibi durur. */
function Value({ children, style }: { children: ReactNode; style: (TextStyle | false | undefined)[] }) {
  return typeof children === 'string' || typeof children === 'number' ? <Text style={style}>{children}</Text> : children;
}

/** Durum sonradan geldiyse gözün önünde yerine oturur; ekranla birlikte gelen durur. */
function MarkBadge({ mark }: { mark: TableMark | null | undefined }) {
  const t = useTokens();
  const [, fresh] = useFresh(mark?.label);
  return (
    mark && (
      <Animated.View style={fresh && animate([settleFrom(t.scale.mark), t.motion.place], [fade, t.motion.fade])}>
        <Badge size="sm" tone={mark.tone}>
          {mark.label}
        </Badge>
      </Animated.View>
    )
  );
}

/** Hücrenin içeriği ve yanındaki durum. Durum yanına sığmıyorsa altına iner. */
function Content<Row>({ column, row, table, style }: { column: TableColumn<Row>; row: Row; table: FormProps<Row>['table']; style: (TextStyle | false | undefined)[] }) {
  const token = useTokens().table;
  const { value, isBlank } = table.valueOf(column, row);
  const written = <Value style={[...style, isBlank && { color: token.soft }]}>{value}</Value>;
  if (!column.mark) return written;
  return (
    <View style={[styles.marked, { columnGap: token.cardGap, rowGap: token.line.textGap }]}>
      <View style={styles.shrink}>{written}</View>
      <MarkBadge mark={column.mark(row)} />
    </View>
  );
}

/** Sonradan gelen satır yerinde belirir, giden solar, kalan kayar. Sıralanınca hepsi yeni yerinde belirir. Tablonun biçimi değişince kimse oynamaz. */
function useRowMoves<Row>({ rows, rowId }: Pick<CoreTableProps<Row>, 'rows' | 'rowId'>) {
  const ids = rows.map(rowId);
  const late = useLate(ids);
  const order = useShuffle(ids);
  const { arriving, ...stays } = useMoves('still');
  return { stays, order, arrive: (id: string) => (late(id) || order > 0) && arriving };
}

/** Sütunun payı ve yazısının yaslandığı yan. */
const placeOf = <Row,>(column: TableColumn<Row>, table: FormProps<Row>['table']) => ({ flex: table.shareOf(column), alignItems: column.align === 'end' ? ('flex-end' as const) : ('flex-start' as const) });

/** Geniş kap: satırlar ve sütunlar. */
function Rows<Row>({ caption, columns, rows, rowId, rowLabel, loading, table, size, stickyHeader = false }: FormProps<Row>) {
  const messages = useMessages(TableTexts);
  const t = useTokens();
  const token = t.table;
  // Seçme sütunu kutusu kadardır, beklerken de.
  const box = t.choice.box.sm;
  const { stays, order, arrive } = useRowMoves({ rows, rowId });
  const line = [styles.line, { minHeight: token.row[size], gap: token.cellGap, paddingHorizontal: token.padding, paddingVertical: token.cellBlock[size] }];
  // Çizgi satırın payından yer alır, yüksekliğine eklenmez.
  const divider = { paddingTop: token.cellBlock[size] - 1, borderTopWidth: 1, borderTopColor: token.divider };
  // Sütun adları ekranın üstüne yapışır, satırlar altındaki çizgiden içeri girer. Yuvarlak köşenin dışında sayfanın zemini durur.
  const [headHeight, setHeadHeight] = useState(token.row[size]);
  const pin = usePin('head', stickyHeader, { covers: headHeight, within: true });
  const ground = useGround(token.ground);
  const headLine = stickyHeader && { paddingBottom: token.cellBlock[size] - token.headLine, borderBottomWidth: token.headLine, borderBottomColor: token.divider };
  const crown = { borderTopStartRadius: token.radius, borderTopEndRadius: token.radius, backgroundColor: token.fill };
  return (
    <MovingGroup>
      <View ref={pin.ref} {...(stickyHeader && { onLayout: pin.onLayout })} role="table" aria-label={caption} aria-busy={loading} style={[styles.sheet, { borderRadius: token.radius, backgroundColor: token.fill }]}>
        <Animated.View
          role="rowgroup"
          testID="head"
          {...(stickyHeader && { onFocus: pin.onFocus, onLayout: ({ nativeEvent }: LayoutChangeEvent) => setHeadHeight(nativeEvent.layout.height) })}
          style={stickyHeader && [styles.head, { backgroundColor: ground }, pin.slide]}
        >
        <View role="row" style={[line, headLine, stickyHeader && crown]}>
          {table.selects && (
            <View role="columnheader">
              <SelectBox label={messages.selectAll} checked={table.some ? 'mixed' : table.all} disabled={rows.length === 0} onPress={() => table.toggleAll(!table.all)} />
            </View>
          )}
          {columns.map((column) => (
            <View key={column.id} role="columnheader" style={placeOf(column, table)}>
              {table.isSortable(column) ? (
                <SortButton label={column.header} direction={table.directionOf(column)} end={column.align === 'end'} onPress={() => table.sortBy(column)} />
              ) : (
                <Text style={[token.header, { color: token.soft }]}>{column.header}</Text>
              )}
            </View>
          ))}
        </View>
        </Animated.View>
        {table.isWaiting ? (
          WAITING.map((index) => (
              <View key={index} style={[line, divider]}>
                {table.selects && <View style={{ width: box }} />}
                {columns.map((column, at) => (
                  <View key={column.id} style={{ flex: table.shareOf(column) }}>
                    <Skeleton count={1} label={index + at === 0 ? messages.loading : undefined} />
                  </View>
                ))}
              </View>
            ))
        ) : (
          <MovingGroup key={order}>
            {rows.map((row, at) => {
              const key = rowId(row);
              const selected = table.isSelected(key);
              return (
                <Animated.View key={key} {...stays} role="row" style={[line, divider, stickyHeader && at === 0 && styles.first, { backgroundColor: selected ? token.selected : token.fill }, arrive(key)]}>
                  {table.selects && (
                    <View role="cell">
                      <SelectBox label={messages.select(rowLabel(row))} checked={selected} onPress={() => table.toggle(key, !selected)} />
                    </View>
                  )}
                  {columns.map((column) => (
                    <View key={column.id} role={column === table.primary ? 'rowheader' : 'cell'} style={placeOf(column, table)}>
                      <Content column={column} row={row} table={table} style={[column === table.primary ? token.strong[size] : token.type[size], { color: token.text }, column.align === 'end' && styles.end]} />
                    </View>
                  ))}
                </Animated.View>
              );
            })}
          </MovingGroup>
        )}
      </View>
    </MovingGroup>
  );
}

/** `edge`: kutunun kartın kenarına uzaklığı. Dokunma alanı kenara yaslanır, yanındaki sıralama butonunun alanına değmez. */
function SelectBox({ label, checked, size = 'sm', edge, disabled = false, onPress }: { label: string; checked: boolean | 'mixed'; size?: 'sm' | 'md'; edge?: number; disabled?: boolean; onPress: () => void }) {
  const t = useTokens();
  const side = t.choice.box[size];
  return (
    <PressBox role="checkbox" aria-label={label} aria-checked={checked} onPress={onPress} inactive={disabled} moment="select" pressedFill={t.table.pressed} radius={t.choice.boxRadius} touch={{ width: side, height: side, backward: edge }}>
      <ChoiceBox checked={checked === true} indeterminate={checked === 'mixed'} size={size} disabled={disabled} />
    </PressBox>
  );
}

/** `flush`: kutusu yazısının başında başlar, yalnızca basılı tonu taşar. */
function SortButton({ label, direction, end, flush = false, onPress }: { label: string; direction: ReturnType<ReturnType<typeof useTable>['directionOf']>; end: boolean; flush?: boolean; onPress: () => void }) {
  const messages = useMessages(TableTexts);
  const t = useTokens();
  const token = t.table;
  const height = t.size.control.xs;
  const start = flush ? 0 : token.sortPad;
  return (
    <PressBox
      aria-label={direction ? `${messages.sortBy(label)}, ${messages[direction](label)}` : messages.sortBy(label)}
      onPress={onPress}
      pressedFill={token.pressed}
      radius={token.sortRadius}
      touch={{ width: t.size.touch, height }}
      bleed={token.sortPad - start}
      style={[styles.line, { flexDirection: end ? 'row-reverse' : 'row', minHeight: height, gap: token.sortGap, paddingStart: start, paddingEnd: token.sortPad, marginStart: -start, marginEnd: -token.sortPad }]}
    >
      <Text style={[token.header, styles.shrink, { color: direction ? token.text : token.soft }]}>{label}</Text>
      <InkContext value={direction ? token.sorted : token.soft}>
        <Icon icon={direction === undefined ? SortIcon : direction === 'ascending' ? ArrowUpIcon : ArrowDownIcon} tone="inherit" />
      </InkContext>
    </PressBox>
  );
}

/** Sıralanan birden çok sütun varsa sütun listeden, yönü yanındaki butondan seçilir. Büyük yazıda kutunun yanına sığmaz, alt satıra iner. */
function Order<Row>({ table, size }: { table: FormProps<Row>['table']; size: TableSize }) {
  const messages = useMessages(TableTexts);
  const token = useTokens().table;
  const { fontSize } = token.type[size];
  const { fontScale } = useWindowDimensions();
  const { sorted } = table;
  return (
    <View style={[styles.order, { width: token.orderBasis * fontSize * textScale(fontSize, fontScale), gap: token.cardGap }]}>
      <View style={styles.grow}>
        <Select hideLabel label={messages.sort} size="md" options={table.sortOptions} value={sorted?.id ?? null} onChange={table.chooseSort} />
      </View>
      {sorted && <IconButton icon={table.directionOf(sorted) === 'descending' ? ArrowDownIcon : ArrowUpIcon} label={table.written} variant="secondary" size="md" onPress={() => table.sortBy(sorted)} />}
    </View>
  );
}

/**
 * Dar kapta sıkı satır: ad üstte, bilgiler altında tek satırda. Sütun adları listenin başında bir kez yazar, satırda yalnızca okunur.
 * Satırın tamamı seçme kutusunun dokunma alanıdır.
 */
function Lines<Row>({ caption, rows, rowId, rowLabel, loading, table, size }: FormProps<Row>) {
  const messages = useMessages(TableTexts);
  const t = useTokens();
  const token = t.table;
  const { facts, primary, onlySort } = table;
  const { stays, order, arrive } = useRowMoves({ rows, rowId });
  const turn = useFresh(table.isWaiting);
  const box = [styles.line, { minHeight: token.line.row, gap: token.gap, paddingHorizontal: token.padding, paddingVertical: token.cellBlock.md }];
  // Çizgi satırın payından yer alır, yüksekliğine eklenmez.
  const line = [box, { minHeight: token.line.row - 1 }];
  const divider = { borderTopWidth: 1, borderTopColor: token.divider };
  const text = [styles.lineText, { gap: token.line.textGap }];
  const soft = { color: token.soft };
  const fact = [token.line.fact, soft];
  const strong = [token.line.strong, { color: token.text }];
  const all = <SelectBox size="md" edge={token.padding} label={messages.selectAll} checked={table.some ? 'mixed' : table.all} disabled={rows.length === 0} onPress={() => table.toggleAll(!table.all)} />;
  // Sıralama butonunun kutusu yazısından uzundur, başlığın satırını uzatmaz.
  const slack = (token.header.lineHeight - t.size.control.xs) / 2;
  return (
    <MovingGroup>
      <View style={{ gap: token.gap }}>
        {table.sortOptions.length > 1 && (
          <View testID="tools" style={styles.tools}>
            <Order table={table} size={size} />
          </View>
        )}
        <View style={[styles.sheet, { borderRadius: token.radius, backgroundColor: token.fill }]}>
          <View style={box}>
            {table.selects && all}
            <View style={text}>
              {onlySort ? (
                <View style={{ marginVertical: slack }}>
                  <SortButton flush label={onlySort.header} direction={table.directionOf(onlySort)} end={false} onPress={() => table.sortBy(onlySort)} />
                </View>
              ) : (
                <Text style={[token.header, soft]}>{primary?.header}</Text>
              )}
              {/* Her satırda sütunun adı değerden önce okunur; burada ikinci kez okunmaz. */}
              <Text aria-hidden style={[t.type.helper, soft]}>
                {facts.map((column, index) => (
                  <Fragment key={column.id}>
                    {index > 0 && ' · '}
                    <Text style={column.strong && token.header}>{column.header}</Text>
                  </Fragment>
                ))}
              </Text>
            </View>
          </View>
          {table.isWaiting ? (
            <Passing turn={turn} way="still">
              {WAITING.map((index) => (
                <View key={index} testID="waiting" style={[box, divider]}>
                  {table.selects && <ChoiceBox checked={false} />}
                  <View style={text}>
                    <View style={styles.name}>
                      <LineBox type={token.line.name}>
                        <Skeleton count={1} label={index === 0 ? messages.loading : undefined} />
                      </LineBox>
                    </View>
                    <View style={styles.name}>
                      <LineBox type={token.line.fact}>
                        <Skeleton count={1} />
                      </LineBox>
                    </View>
                  </View>
                </View>
              ))}
            </Passing>
          ) : (
            <View role="list" aria-label={caption} aria-busy={loading}>
              <MovingGroup key={order}>
                {rows.map((row) => {
                  const key = rowId(row);
                  const selected = table.isSelected(key);
                  const written = facts.flatMap((column) => {
                    const { value, isBlank } = table.valueOf(column, row);
                    return isBlank ? [] : [{ column, value }];
                  });
                  const spoken = table.spokenOf(row);
                  const body = (
                    <View style={text}>
                      <View style={[styles.lineTop, { columnGap: token.cardGap, rowGap: token.line.textGap }]}>
                        <View style={styles.shrink}>
                          <Value style={[token.line.name, { color: token.text }]}>{primary?.cell(row)}</Value>
                        </View>
                        {table.columnsWithMark.map((column) => (
                          // Rozet yazıdan uzundur, satırı uzatmaz.
                          <View key={column.id} style={{ marginVertical: (token.line.name.lineHeight - t.badge.height.sm) / 2 }}>
                            <MarkBadge mark={column.mark?.(row)} />
                          </View>
                        ))}
                      </View>
                      {written.length > 0 && (
                        <Text style={fact}>
                          {written.map(({ column, value }, index) => (
                            <Fragment key={column.id}>
                              {index > 0 && ' · '}
                              <Text style={column.strong && strong}>{value}</Text>
                            </Fragment>
                          ))}
                        </Text>
                      )}
                    </View>
                  );
                  return (
                    <Animated.View key={key} {...stays} role="listitem" style={[divider, { backgroundColor: token.fill }, arrive(key)]}>
                      {table.selects ? (
                        <TokensContext value={ringInside(t)}>
                          <PressBox
                            still
                            role="checkbox"
                            aria-label={[messages.select(rowLabel(row)), spoken].filter(Boolean).join(', ')}
                            aria-checked={selected}
                            onPress={() => table.toggle(key, !selected)}
                            moment="select"
                            pressedFill={selected ? token.selectedPressed : token.pressed}
                            radius={0}
                            style={line}
                          >
                            <StateLayer under visible={selected} fill={token.selected} radius={0} />
                            <ChoiceBox checked={selected} />
                            {body}
                          </PressBox>
                        </TokensContext>
                      ) : (
                        <View accessible aria-label={[rowLabel(row), spoken].filter(Boolean).join(', ')} style={line}>
                          {body}
                        </View>
                      )}
                    </Animated.View>
                  );
                })}
              </MovingGroup>
            </View>
          )}
        </View>
      </View>
    </MovingGroup>
  );
}

/** Dar kap: her satır bir kart. Sütun adı değerin yanında yazar. Tümünü seçme ve sıralama, tablonun başlığındaki gibi üstte tek satırdır. */
function Cards<Row>({ caption, rows, rowId, rowLabel, loading, table, size }: FormProps<Row>) {
  const messages = useMessages(TableTexts);
  const t = useTokens();
  const token = t.table;
  const sorts = table.sortOptions.length > 0;
  const { facts } = table;
  const { stays, order, arrive } = useRowMoves({ rows, rowId });
  const turn = useFresh(table.isWaiting);
  const box = [styles.line, { width: token.select, height: token.select }];
  const none = rows.length === 0;
  const toggleAll = () => table.toggleAll(!table.all);
  const word = useWordWidth();
  const card = (selected: boolean) => ({
    gap: token.cardGap,
    padding: token.padding,
    borderWidth: t.lineWidth.control,
    borderColor: selected ? token.selectedBorder : 'transparent',
    borderRadius: token.radius,
    backgroundColor: selected ? token.selected : token.fill,
  });
  return (
    <MovingGroup>
      <View style={{ gap: token.gap }}>
        {(sorts || table.selects) && (
          <View testID="tools" style={[styles.tools, { columnGap: token.gap, rowGap: token.cardGap }]}>
            {table.selects &&
              (sorts ? (
                // Hepsini seçen kutu kartların kutularıyla aynı sütundadır.
                <View style={[box, { marginStart: token.padding + t.lineWidth.control }]}>
                  <SelectBox size="md" label={messages.selectAll} checked={table.some ? 'mixed' : table.all} disabled={none} onPress={toggleAll} />
                </View>
              ) : (
                <Checkbox label={messages.selectAll} checked={table.all} indeterminate={table.some} disabled={none} onChange={toggleAll} />
              ))}
            {table.onlySort && <SortButton label={table.onlySort.header} direction={table.directionOf(table.onlySort)} end={false} onPress={() => table.sortBy(table.onlySort!)} />}
            {sorts && !table.onlySort && <Order table={table} size={size} />}
          </View>
        )}
        {table.isWaiting ? (
          // Gelecek kartın kutusu ve satırları: kart aynı yere gelir, sayfa zıplamaz.
          <Passing turn={turn} way="still" style={{ gap: token.cardGap }}>
            {WAITING.map((index) => (
              <View key={index} testID="waiting" style={card(false)}>
                <View style={styles.line}>
                  {table.selects && <View style={box} />}
                  <View style={styles.name}>
                    <LineBox type={token.strong[size]}>
                      <Skeleton count={1} label={index === 0 ? messages.loading : undefined} />
                    </LineBox>
                  </View>
                </View>
                {facts.map((column) => (
                  <View key={column.id} style={[styles.line, styles.apart, { gap: token.cellGap }]}>
                    {[0, 1].map((side) => (
                      <View key={side} style={styles.word}>
                        <LineBox type={token.type[size]}>
                          <Skeleton count={1} />
                        </LineBox>
                      </View>
                    ))}
                  </View>
                ))}
              </View>
            ))}
          </Passing>
        ) : (
          <View role="list" aria-label={caption} aria-busy={loading} style={{ gap: token.cardGap }}>
            <MovingGroup key={order}>
              {rows.map((row) => {
                const key = rowId(row);
                const selected = table.isSelected(key);
                return (
                  <Animated.View key={key} {...stays} role="listitem" style={[card(selected), arrive(key)]}>
                    <View style={styles.line}>
                      {table.selects && (
                        <View style={box}>
                          <SelectBox size="md" label={messages.select(rowLabel(row))} checked={selected} onPress={() => table.toggle(key, !selected)} />
                        </View>
                      )}
                      <View style={styles.grow}>
                        {table.primary && <Content column={table.primary} row={row} table={table} style={[token.strong[size], { color: token.text }]} />}
                      </View>
                    </View>
                    {facts.map((column) => (
                      // Ad ve değer tek durakta okunur. Değer, adın en uzun kelimesinin yanına sığmıyorsa altına iner.
                      <View key={column.id} accessible={isText(table.valueOf(column, row).value)} style={[styles.line, styles.fact, { columnGap: token.cellGap }]}>
                        <Text style={[t.type.helper, wordOrBelow(word(column.header, t.type.helper)), { color: token.soft }]}>{column.header}</Text>
                        <View style={styles.value}>
                          <Content column={column} row={row} table={table} style={[token.type[size], styles.end, { color: token.text }]} />
                        </View>
                      </View>
                    ))}
                  </Animated.View>
                );
              })}
            </MovingGroup>
          </View>
        )}
      </View>
    </MovingGroup>
  );
}

const isText = (value: ReactNode) => typeof value === 'string' || typeof value === 'number';

const styles = StyleSheet.create({
  root: { width: '100%' },
  top: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'space-between' },
  sheet: { overflow: 'hidden' },
  // Kayan satırların üstündedir.
  head: { zIndex: 1 },
  first: { borderTopColor: 'transparent' },
  marked: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', maxWidth: '100%' },
  lineText: { flex: 1, alignItems: 'flex-start' },
  lineTop: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', alignSelf: 'stretch' },
  line: { flexDirection: 'row', alignItems: 'center' },
  tools: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center' },
  // Daralabilseydi Yoga tabanını 0 sayar, sıralama alta inmek yerine ezilirdi.
  order: { flexDirection: 'row', alignItems: 'center', flexGrow: 1, flexShrink: 0, maxWidth: '100%' },
  apart: { justifyContent: 'space-between' },
  fact: { flexWrap: 'wrap' },
  value: { flexShrink: 1, maxWidth: '100%', marginStart: 'auto' },
  shrink: { flexShrink: 1 },
  grow: { flex: 1 },
  end: { textAlign: 'right' },
  // Beklerken kartın adı ve altındaki yazılar.
  name: { width: '40%' },
  word: { width: '20%' },
});
