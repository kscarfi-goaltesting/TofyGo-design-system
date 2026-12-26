import { useRef, type ReactNode } from 'react';
import { StyleSheet, Text, useWindowDimensions, View, type TextStyle } from 'react-native';
import Animated from 'react-native-reanimated';
import { TableTexts, useFresh, useMessages, useTable, type TableColumn, type TableProps as CoreTableProps, type TableSize } from '@ds/core';
import { ArrowDownIcon, ArrowUpIcon, SortIcon } from '@ds/icons';
import { Checkbox } from '../Checkbox/Checkbox.tsx';
import { Icon } from '../Icon/Icon.tsx';
import { IconButton } from '../IconButton/IconButton.tsx';
import { Select } from '../Select/Select.tsx';
import { Skeleton } from '../Skeleton/Skeleton.tsx';
import { useTokens } from '../AppProvider/context.ts';
import { useAnnounce, useLiveRegion } from '../internal/announce.ts';
import { ChoiceBox } from '../internal/choice.tsx';
import { RowContext, useContainer, useWideItem } from '../internal/container.tsx';
import { InkContext } from '../internal/ink.ts';
import { LineBox } from '../internal/line-box.tsx';
import { MovingGroup, Passing, useLate, useMoves, useShuffle } from '../internal/moving.tsx';
import type { NativeProps } from '../internal/native-props.ts';
import { PressBox } from '../internal/press.tsx';
import { textScale } from '../internal/text-scale.ts';
import { useWordWidth, wordOrBelow } from '../internal/word-width.ts';

export interface TableProps<Row> extends CoreTableProps<Row>, NativeProps {}

/** Beklerken çizilen satır sayısı. */
const WAITING = [0, 1, 2, 3];

export function Table<Row>({ caption, hideCaption, empty, size = 'md', testID, style, ref, ...data }: TableProps<Row>) {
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
  const narrow = width === null ? !reached.includes('md') : width < token.narrow;
  const form = { ...data, table, size, caption };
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
      ) : narrow ? (
        <Cards {...form} />
      ) : (
        // Hücredeki parçanın yatay yerini sütun verir.
        <RowContext value="aligned">
          <Rows {...form} />
        </RowContext>
      )}
    </View>
  );
}

interface FormProps<Row> extends CoreTableProps<Row> {
  table: ReturnType<typeof useTable<Row>>;
  size: TableSize;
}

/** Hücre yazıysa rengini ve boyunu tablodan alır; bileşense olduğu gibi durur. */
function Value({ children, style }: { children: ReactNode; style: (TextStyle | false | undefined)[] }) {
  return typeof children === 'string' || typeof children === 'number' ? <Text style={style}>{children}</Text> : children;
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
function Rows<Row>({ caption, columns, rows, rowId, rowLabel, loading, table, size }: FormProps<Row>) {
  const messages = useMessages(TableTexts);
  const t = useTokens();
  const token = t.table;
  // Seçme sütunu kutusu kadardır, beklerken de.
  const box = t.choice.box.sm;
  const { stays, order, arrive } = useRowMoves({ rows, rowId });
  const line = [styles.line, { minHeight: token.row[size], gap: token.cellGap, paddingHorizontal: token.padding, paddingVertical: token.cellBlock[size] }];
  // Çizgi satırın payından yer alır, yüksekliğine eklenmez.
  const divider = { paddingTop: token.cellBlock[size] - 1, borderTopWidth: 1, borderTopColor: token.divider };
  return (
    <MovingGroup>
      <View role="table" aria-label={caption} aria-busy={loading} style={[styles.sheet, { borderRadius: token.radius, backgroundColor: token.fill }]}>
        <View role="row" style={line}>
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
            {rows.map((row) => {
              const key = rowId(row);
              const selected = table.isSelected(key);
              return (
                <Animated.View key={key} {...stays} role="row" style={[line, divider, { backgroundColor: selected ? token.selected : token.fill }, arrive(key)]}>
                  {table.selects && (
                    <View role="cell">
                      <SelectBox label={messages.select(rowLabel(row))} checked={selected} onPress={() => table.toggle(key, !selected)} />
                    </View>
                  )}
                  {columns.map((column) => (
                    <View key={column.id} role={column === table.primary ? 'rowheader' : 'cell'} style={placeOf(column, table)}>
                      <Value style={[column === table.primary ? token.strong[size] : token.type[size], { color: token.text }, column.align === 'end' && styles.end]}>{column.cell(row)}</Value>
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

function SelectBox({ label, checked, size = 'sm', disabled = false, onPress }: { label: string; checked: boolean | 'mixed'; size?: 'sm' | 'md'; disabled?: boolean; onPress: () => void }) {
  const t = useTokens();
  const side = t.choice.box[size];
  return (
    <PressBox role="checkbox" aria-label={label} aria-checked={checked} onPress={onPress} inactive={disabled} moment="select" pressedFill={t.table.pressed} radius={t.choice.boxRadius} touch={{ width: side, height: side }}>
      <ChoiceBox checked={checked === true} indeterminate={checked === 'mixed'} size={size} disabled={disabled} />
    </PressBox>
  );
}

function SortButton({ label, direction, end, onPress }: { label: string; direction: ReturnType<ReturnType<typeof useTable>['directionOf']>; end: boolean; onPress: () => void }) {
  const messages = useMessages(TableTexts);
  const t = useTokens();
  const token = t.table;
  const height = t.size.control.xs;
  return (
    <PressBox
      aria-label={direction ? `${messages.sortBy(label)}, ${messages[direction](label)}` : messages.sortBy(label)}
      onPress={onPress}
      pressedFill={token.pressed}
      radius={token.sortRadius}
      touch={{ width: t.size.touch, height }}
      style={[styles.line, { flexDirection: end ? 'row-reverse' : 'row', minHeight: height, gap: token.sortGap, paddingHorizontal: token.sortPad, marginHorizontal: -token.sortPad }]}
    >
      <Text style={[token.header, styles.shrink, { color: direction ? token.text : token.soft }]}>{label}</Text>
      <InkContext value={direction ? token.sorted : token.soft}>
        <Icon icon={direction === undefined ? SortIcon : direction === 'ascending' ? ArrowUpIcon : ArrowDownIcon} tone="inherit" />
      </InkContext>
    </PressBox>
  );
}

/** Dar kap: her satır bir kart. Sütun adı değerin yanında yazar. Tümünü seçme ve sıralama, tablonun başlığındaki gibi üstte tek satırdır. */
function Cards<Row>({ caption, columns, rows, rowId, rowLabel, loading, table, size }: FormProps<Row>) {
  const messages = useMessages(TableTexts);
  const t = useTokens();
  const token = t.table;
  const sorts = table.sortOptions.length > 0;
  const { sorted } = table;
  const { fontSize } = token.type[size];
  const { fontScale } = useWindowDimensions();
  const { stays, order, arrive } = useRowMoves({ rows, rowId });
  const turn = useFresh(table.isWaiting);
  const box = [styles.line, { width: token.select, height: token.select }];
  const none = rows.length === 0;
  const toggleAll = () => table.toggleAll(!table.all);
  const facts = columns.filter((column) => column !== table.primary);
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
            {sorts && !table.onlySort && (
              // Büyük yazıda kutunun yanına sığmaz, alt satıra iner.
              <View style={[styles.order, { width: token.orderBasis * fontSize * textScale(fontSize, fontScale), gap: token.cardGap }]}>
                <View style={styles.grow}>
                  <Select hideLabel label={messages.sort} size="md" options={table.sortOptions} value={sorted?.id ?? null} onChange={table.chooseSort} />
                </View>
                {sorted && <IconButton icon={table.directionOf(sorted) === 'descending' ? ArrowDownIcon : ArrowUpIcon} label={table.written} variant="secondary" size="md" onPress={() => table.sortBy(sorted)} />}
              </View>
            )}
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
                        <Value style={[token.strong[size], { color: token.text }]}>{table.primary?.cell(row)}</Value>
                      </View>
                    </View>
                    {facts.map((column) => (
                      // Ad ve değer tek durakta okunur. Değer, adın en uzun kelimesinin yanına sığmıyorsa altına iner.
                      <View key={column.id} accessible={isText(column.cell(row))} style={[styles.line, styles.fact, { columnGap: token.cellGap }]}>
                        <Text style={[t.type.helper, wordOrBelow(word(column.header, t.type.helper)), { color: token.soft }]}>{column.header}</Text>
                        <View style={styles.value}>
                          <Value style={[token.type[size], styles.end, { color: token.text }]}>{column.cell(row)}</Value>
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
