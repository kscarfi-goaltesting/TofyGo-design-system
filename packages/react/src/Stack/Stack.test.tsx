import { page } from 'vitest/browser';
import { afterEach, describe, expect, it } from 'vitest';
import { render } from '../../test/render.tsx';
import { Alert } from '../Alert/Alert.tsx';
import { Button } from '../Button/Button.tsx';
import { EmptyState } from '../EmptyState/EmptyState.tsx';
import { List, ListItem } from '../ListItem/ListItem.tsx';
import { NumberInput } from '../NumberInput/NumberInput.tsx';
import { Select } from '../Select/Select.tsx';
import { Skeleton } from '../Skeleton/Skeleton.tsx';
import { Slider } from '../Slider/Slider.tsx';
import { Text } from '../Text/Text.tsx';
import { Textarea } from '../Textarea/Textarea.tsx';
import { TextField } from '../TextField/TextField.tsx';
import { Stack } from './Stack.tsx';

const style = (element: Element) => getComputedStyle(element);

describe('Stack', () => {
  afterEach(() => page.viewport(390, 800));

  it('kabı daralınca alt alta, genişleyince yan yana durur', async () => {
    const { getByTestId } = await render(
      <Stack horizontalFrom="md" testID="row">
        <Text>a</Text>
        <Text>b</Text>
      </Stack>,
    );
    const row = getByTestId('row').element();
    expect(style(row).flexDirection).toBe('column');
    await page.viewport(1024, 768);
    await expect.poll(() => style(row).flexDirection).toBe('row');
  });

  it('boşluklar ölçekten gelir', async () => {
    const gaps = ['none', 'xs', 'sm', 'md', 'lg', 'xl', '2xl'] as const;
    const { getByTestId } = await render(
      gaps.map((gap) => (
        <Stack key={gap} gap={gap} testID={gap}>
          <Text>a</Text>
        </Stack>
      )),
    );
    expect(gaps.map((gap) => parseFloat(style(getByTestId(gap).element()).rowGap))).toEqual([0, 8, 16, 24, 32, 48, 64]);
  });

  it('yan yana dizide uzun yazı sarılır, satırı taşırmaz', async () => {
    const { getByTestId } = await render(
      <div style={{ inlineSize: 240 }}>
        <Stack direction="horizontal" testID="row">
          <Text>Listen to the story</Text>
          <Text>Then say the word that you hear in the last sentence.</Text>
        </Stack>
      </div>,
    );
    const row = getByTestId('row').element();
    expect(row.scrollWidth).toBeLessThanOrEqual(row.clientWidth);
  });

  it.each([640, 320])('%i px kapta alan ve liste kalan yeri alır, butonun yazısı tek satırda kalır', async (width) => {
    const parts = {
      field: <TextField label="Class name" />,
      textarea: <Textarea label="Note" />,
      select: <Select label="Level" options={[{ value: 'a', label: 'A1' }]} />,
      slider: <Slider label="Volume" defaultValue={40} />,
      alert: <Alert title="Saved" />,
      empty: <EmptyState title="No classes yet" />,
      skeleton: <Skeleton />,
      list: (
        <List label="Children">
          <ListItem title="Deniz" />
        </List>
      ),
    };
    const { getByTestId } = await render(
      <div style={{ inlineSize: width }}>
        <Button testID="alone">Save changes</Button>
        {Object.entries(parts).map(([name, part]) => (
          <Stack key={name} direction="horizontal" testID={name}>
            {part}
            <Button>Save changes</Button>
          </Stack>
        ))}
      </div>,
    );
    const size = (element: Element) => {
      const box = element.getBoundingClientRect();
      return [Math.round(box.width), Math.round(box.height)];
    };
    const alone = size(getByTestId('alone').element());
    for (const name of Object.keys(parts)) {
      // Select'in listesi kapalıyken görünmeyen bir kutudur.
      const [part, button] = [...getByTestId(name).element().children].filter((child) => child.getBoundingClientRect().width > 0);
      expect([name, size(part!)[0], ...size(button!)]).toEqual([name, width - 16 - alone[0]!, ...alone]);
    }
  });

  it('kendi eni olan alan yan yana dizide daralmaz; sarmalı dizide sığmayan alan alta iner ve satırı doldurur', async () => {
    const { getByTestId } = await render(
      <>
        <Stack direction="horizontal" testID="number">
          <NumberInput label="Children" />
          <Text>Up to thirty children can join one class.</Text>
        </Stack>
        <div style={{ inlineSize: 240 }}>
          <Stack direction="horizontal" wrap testID="wrapped">
            <Button>Save</Button>
            <TextField label="Class name" />
          </Stack>
        </div>
      </>,
    );
    const number = getByTestId('number').element();
    expect(number.querySelector('.ds-number-input')!.getBoundingClientRect().width).toBeGreaterThan(160);
    expect(number.scrollWidth).toBeLessThanOrEqual(number.clientWidth);
    const [button, field] = [...getByTestId('wrapped').element().children].map((child) => child.getBoundingClientRect());
    expect(field!.top).toBeGreaterThan(button!.bottom);
    expect(field!.width).toBe(240);
  });

  it('`grow` alan parçalar kalan yeri eşit paylaşır', async () => {
    const { getByTestId } = await render(
      <Stack direction="horizontal">
        <Stack grow testID="first">
          <Text>a</Text>
        </Stack>
        <Stack grow testID="second">
          <Text>a longer line</Text>
        </Stack>
      </Stack>,
    );
    const width = (id: string) => getByTestId(id).element().getBoundingClientRect().width;
    expect(width('first')).toBeCloseTo(width('second'), 0);
  });
});
