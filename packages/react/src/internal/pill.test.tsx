import type { ReactNode } from 'react';
import { ControlGroupContext, type ShapedProps } from '@ds/core';
import { ListenIcon } from '@ds/icons';
import { describe, expect, it } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import * as T from '../index.ts';

const cities = [
  { value: 'izmir', label: 'İzmir' },
  { value: 'van', label: 'Van' },
];

/** Şekli alan her bileşen: çizimi ve köşesi ölçülen kutusu. */
const shaped: [name: string, part: string, draw: (props: ShapedProps) => ReactNode][] = [
  ['Button', '.ds-button', (props) => <T.Button {...props}>Go on</T.Button>],
  ['IconButton', '.ds-icon-button', (props) => <T.IconButton {...props} icon={ListenIcon} label="Listen" />],
  ['TextField', '.ds-field__box', (props) => <T.TextField {...props} label="Class" />],
  ['SearchField', '.ds-field__box', (props) => <T.SearchField {...props} label="Words" />],
  ['PasswordField', '.ds-field__box', (props) => <T.PasswordField {...props} label="Password" />],
  ['NumberInput', '.ds-field__box', (props) => <T.NumberInput {...props} label="Minutes" />],
  ['Select', '.ds-field__box', (props) => <T.Select {...props} label="City" options={cities} />],
  ['Combobox', '.ds-field__box', (props) => <T.Combobox {...props} label="City" options={cities} />],
  ['DatePicker', '.ds-field__box', (props) => <T.DatePicker {...props} label="Day" />],
  ['TimePicker', '.ds-field__box', (props) => <T.TimePicker {...props} label="Time" />],
  ['SegmentedControl', '.ds-segmented-control__track', (props) => <T.SegmentedControl {...props} label="City" options={cities} defaultValue="van" />],
  ['Tabs', '.ds-tabs__tab', (props) => <T.Tabs {...props} label="City" tabs={cities.map(({ value, label }) => ({ id: value, label, content: label }))} />],
  ['Skeleton', '.ds-skeleton__block', (props) => <T.Skeleton {...props} kind="button" />],
];

const radiusOf = (element: Element) => parseFloat(getComputedStyle(element).borderTopLeftRadius);
const heightOf = (element: Element) => element.getBoundingClientRect().height;

describe('Hap biçim', () => {
  it.each(shaped)('%s: köşe boyun yarısıdır, "rounded" eski köşesinde kalır', async (_, part, draw) => {
    const { container, update } = await render(draw({ shape: 'pill' }));
    const box = () => container.querySelector(part)!;
    expect(radiusOf(box())).toBeCloseTo(heightOf(box()) / 2, 0);
    const height = heightOf(box());
    await update(draw({ shape: 'rounded' }));
    // Köşe markanın kendi ölçeğine döner. Çok yuvarlak ölçekte iki biçimin köşesi buluşabilir, payı buluşmaz.
    expect(container.querySelector('.ds-pill')).toBeNull();
    expect(radiusOf(box())).toBeLessThanOrEqual(height / 2);
    // Biçim boyu değiştirmez: aynı satırdaki iki biçim aynı yüksekliktedir.
    expect(heightOf(box())).toBe(height);
  });

  it('yan boşluk artar: yuvarlak uç yazıya yaklaşmaz', async () => {
    const { getByRole } = await render(
      <>
        <T.Button shape="rounded">Go on</T.Button>
        <T.Button shape="pill">Go back</T.Button>
      </>,
    );
    const [plain, pill] = [getByRole('button', { name: 'Go on' }), getByRole('button', { name: 'Go back' })].map((button) => parseFloat(getComputedStyle(button.element()).paddingInlineStart)) as [number, number];
    expect(pill).toBeGreaterThan(plain);
  });

  it('yazı iki satıra inince köşe tek satırın yarıçapında kalır', async () => {
    const { getByRole } = await render(
      <div style={{ width: 200 }}>
        <T.Button shape="pill">Open the passport page and press your first stamp</T.Button>
      </div>,
    );
    const button = getByRole('button').element();
    const oneLine = parseFloat(getComputedStyle(button).minHeight);
    expect(heightOf(button)).toBeGreaterThan(oneLine);
    expect(radiusOf(button)).toBeCloseTo(oneLine / 2, 1);
  });

  it('içteki dolgu dıştakiyle eş merkezlidir', async () => {
    const { container } = await render(<T.SegmentedControl label="City" shape="pill" options={cities} defaultValue="van" />);
    const track = container.querySelector('.ds-segmented-control__track')!;
    await expect.poll(() => container.querySelector('.ds-segmented-control__ground')!.hasAttribute('data-placed')).toBe(true);
    const ground = container.querySelector('.ds-slide__part')!;
    const inset = ground.getBoundingClientRect().top - track.getBoundingClientRect().top;
    expect(inset).toBeGreaterThan(0);
    expect(radiusOf(ground)).toBeCloseTo(radiusOf(track) - inset, 0);
  });

  it('grubun biçimi içindekilerin hepsinde geçer', async () => {
    const { container } = await render(
      <ControlGroupContext value={{ shape: 'pill' }}>
        <T.Button shape="rounded">One</T.Button>
        <T.Button>Two</T.Button>
      </ControlGroupContext>,
    );
    for (const button of container.querySelectorAll('.ds-button')) expect(radiusOf(button)).toBeCloseTo(heightOf(button) / 2, 0);
  });

  it('çok satırlı alan, etiket alanı ve şık hap olmaz', async () => {
    const { container } = await render(
      <ControlGroupContext value={{ shape: 'pill' }}>
        <T.Textarea label="Note" />
        <T.TagInput label="Words" />
        <T.AnswerGroup label="Which one is a cat?" options={[{ value: 'a', label: 'cat' }, { value: 'b', label: 'dog' }]} />
      </ControlGroupContext>,
    );
    expect(container.querySelectorAll('.ds-pill')).toHaveLength(0);
  });

  it('erişilebilirlik sorunu yok', async () => {
    const { container } = await render(
      <ControlGroupContext value={{ shape: 'pill' }}>
        {shaped.map(([name, , draw]) => (
          <div key={name}>{draw({})}</div>
        ))}
      </ControlGroupContext>,
    );
    await expectNoAxeProblems(container);
  });
});
