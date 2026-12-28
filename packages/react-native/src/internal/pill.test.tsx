import type { ReactElement } from 'react';
import { ControlGroupContext, type ShapedProps } from '@ds/core';
import { ListenIcon } from '@ds/icons';
import { getTokens } from '@ds/tokens/native';
import { StyleSheet, type ViewStyle } from 'react-native';
import { render } from '../../test/render.tsx';
import * as T from '../index.ts';

const cities = [
  { value: 'izmir', label: 'İzmir' },
  { value: 'van', label: 'Van' },
];

/** Şekli alan her bileşen, md boyunda. */
const shaped: [name: string, draw: (props: ShapedProps) => ReactElement][] = [
  ['Button', (props) => <T.Button {...props} size="md">Go on</T.Button>],
  ['IconButton', (props) => <T.IconButton {...props} size="md" icon={ListenIcon} label="Listen" />],
  ['TextField', (props) => <T.TextField {...props} size="md" label="Class" />],
  ['SearchField', (props) => <T.SearchField {...props} size="md" label="Words" />],
  ['PasswordField', (props) => <T.PasswordField {...props} size="md" label="Password" />],
  ['NumberInput', (props) => <T.NumberInput {...props} size="md" label="Minutes" />],
  ['Select', (props) => <T.Select {...props} size="md" label="City" options={cities} />],
  ['Combobox', (props) => <T.Combobox {...props} size="md" label="City" options={cities} />],
  ['DatePicker', (props) => <T.DatePicker {...props} size="md" label="Day" />],
  ['TimePicker', (props) => <T.TimePicker {...props} size="md" label="Time" />],
  ['SegmentedControl', (props) => <T.SegmentedControl {...props} size="md" label="City" options={cities} defaultValue="van" />],
  ['Tabs', (props) => <T.Tabs {...props} size="md" label="City" tabs={cities.map(({ value, label }) => ({ id: value, label, content: label }))} />],
];

interface Node {
  props: { style?: unknown };
  children: (Node | string)[];
}
const { radius, size } = getTokens();
const half = size.control.md / 2;

/** Ağaçtaki bütün köşeler. */
function radiiOf(node: Node | string): number[] {
  if (typeof node === 'string') return [];
  const radius = StyleSheet.flatten(node.props.style as ViewStyle | undefined)?.borderRadius;
  return [...(typeof radius === 'number' ? [radius] : []), ...node.children.flatMap(radiiOf)];
}
const radii = async (ui: ReactElement) => {
  const { root } = await render(ui);
  return radiiOf(root as unknown as Node);
};

describe('Hap biçim', () => {
  it.each(shaped)('%s: köşe boyun yarısıdır, "rounded" markanın köşesinde kalır', async (_, draw) => {
    expect(await radii(draw({ shape: 'pill' }))).toContain(half);
    // Köşesi zaten boyun yarısı olan markada iki biçimin köşesi aynıdır; fark yan boşluktadır.
    if (radius.control.md !== half && radius.field.md !== half) expect(await radii(draw({ shape: 'rounded' }))).not.toContain(half);
  });

  it('yan boşluk artar: yuvarlak uç yazıya yaklaşmaz', async () => {
    const { getByTestId } = await render(
      <>
        <T.Button shape="rounded" testID="plain">Go on</T.Button>
        <T.Button shape="pill" testID="pill">Go on</T.Button>
      </>,
    );
    const side = (id: string) => StyleSheet.flatten(getByTestId(id).props['style'] as ViewStyle)!.paddingHorizontal as number;
    expect(side('pill')).toBeGreaterThan(side('plain'));
  });

  it('grubun biçimi içindekilerin hepsinde geçer', async () => {
    const { getByTestId } = await render(
      <ControlGroupContext value={{ shape: 'pill' }}>
        <T.Button shape="rounded" size="md" testID="one">One</T.Button>
      </ControlGroupContext>,
    );
    expect(getByTestId('one')).toHaveStyle({ borderRadius: half });
  });

  it('çok satırlı alan ve etiket alanı hap olmaz', async () => {
    const shapes = async (value: 'pill' | 'rounded') =>
      radii(
        <ControlGroupContext value={value && { shape: value }}>
          <T.Textarea label="Note" />
        </ControlGroupContext>,
      );
    expect(await shapes('pill')).toEqual(await shapes('rounded'));
  });
});
