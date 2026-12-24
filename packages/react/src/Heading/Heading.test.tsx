import { describe, expect, it } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { Icon } from '../Icon/Icon.tsx';
import { Spinner } from '../Spinner/Spinner.tsx';
import { Stack } from '../Stack/Stack.tsx';
import { Text } from '../Text/Text.tsx';
import { Card } from '../Card/Card.tsx';
import { StarIcon } from '@tofygo/icons';
import { Heading } from './Heading.tsx';

const px = (element: Element) => parseFloat(getComputedStyle(element).fontSize);

describe('Heading', () => {
  it('düzey ile görünen boy ayrıdır', async () => {
    const { getByRole } = await render(
      <Heading level={3} size="display">
        Where to today?
      </Heading>,
    );
    await expect.element(getByRole('heading', { level: 3 })).toHaveAttribute('data-size', 'display');
  });

  it('boyu ekrana değil kabına bakar', async () => {
    const { getByText } = await render(
      <div style={{ inlineSize: 1200 }}>
        <Heading level={1}>wide</Heading>
        <div style={{ inlineSize: 320 }}>
          <Card>
            <Heading level={2} size="display">
              narrow
            </Heading>
          </Card>
        </div>
      </div>,
    );
    expect(px(getByText('wide').element())).toBeGreaterThanOrEqual(px(getByText('narrow').element()));
  });
});

describe('Text', () => {
  it('fazla satır kesilir, dili söylenir', async () => {
    const { getByText } = await render(
      <Text lang="en" maxLines={1}>
        Tofy packs a map, a blue scarf, two apples and a small bell.
      </Text>,
    );
    const element = getByText(/Tofy packs/).element();
    expect(element.getAttribute('lang')).toBe('en');
    expect(element.scrollHeight).toBeGreaterThan(element.clientHeight);
  });
});

describe('Icon', () => {
  it('adı yoksa süstür, varsa resimdir', async () => {
    const { container, getByRole } = await render(
      <>
        <Icon icon={StarIcon} />
        <Icon icon={StarIcon} label="Favourite" />
      </>,
    );
    expect(container.querySelectorAll('svg[aria-hidden="true"]')).toHaveLength(1);
    await expect.element(getByRole('img', { name: 'Favourite' })).toBeVisible();
    await expectNoAxeProblems(container);
  });
});

describe('Stack', () => {
  it('kabı daralınca alt alta geçer', async () => {
    const Row = () => (
      <Stack horizontalFrom="md" testID="row">
        <Text>a</Text>
        <Text>b</Text>
      </Stack>
    );
    const { getByTestId } = await render(<Row />);
    expect(getComputedStyle(getByTestId('row').element()).flexDirection).toBe('column');
  });
});

describe('Spinner', () => {
  it('ilk saniye boştur, sonra duyurur', async () => {
    const { container, getByRole } = await render(<Spinner />);
    expect(getByRole('status').element().textContent).toBe('');
    await expect.element(getByRole('status')).toHaveTextContent('Loading');
    await expectNoAxeProblems(container);
  });
});
