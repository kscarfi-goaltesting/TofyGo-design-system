import { StyleSheet } from 'react-native';
import { userEvent } from '@testing-library/react-native';
import type { TestInstance } from 'test-renderer';
import { render } from '../../test/render.tsx';
import { Button } from '../Button/Button.tsx';
import { Text } from '../Text/Text.tsx';
import { ReportCard } from './ReportCard.tsx';

const user = userEvent.setup();
const adult = { audience: 'adult' } as const;
const next = 'Speaking, 10 minutes.';

describe('ReportCard', () => {
  it('başlığı, içeriği ve en altta yapılacak tek işi gösterir', async () => {
    const onPress = jest.fn();
    const screen = await render(
      <ReportCard title="Deniz’s week" summary="Deniz can follow a short talk." nextStep={next} action={<Button onPress={onPress}>Open lesson</Button>}>
        <Text>Four tasks.</Text>
      </ReportCard>,
      adult,
    );
    expect(screen.getByRole('heading', { name: 'Deniz’s week' })).toBeOnTheScreen();
    for (const text of ['Deniz can follow a short talk.', 'Four tasks.', 'Next step', next]) expect(screen.getByText(text)).toBeOnTheScreen();
    await user.press(screen.getByRole('button', { name: 'Open lesson' }));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('buton daralıp yazısını bölmez: cümlenin yanına sığmazsa alt satıra iner', async () => {
    const screen = await render(<ReportCard title="Deniz’s week" nextStep={next} action={<Button>Open lesson</Button>} />, adult);
    const [step, button] = (screen.getByTestId('next').children as TestInstance[]).map((part) => StyleSheet.flatten(part.props.style));
    expect(screen.getByTestId('next')).toHaveStyle({ flexDirection: 'row', flexWrap: 'wrap' });
    expect(step).toMatchObject({ flexBasis: 240, flexGrow: 1, flexShrink: 0, maxWidth: '100%' });
    expect(button).toMatchObject({ maxWidth: '100%' });
    expect(button).not.toHaveProperty('flexShrink');
  });

  it('yapılacak işin yeri beklerken de ayrılır, yazısı ve butonu veriyle gelir', async () => {
    const card = (loading: boolean) => <ReportCard title="Class 4B" nextStep={next} action={<Button>Open lesson</Button>} loading={loading} />;
    const screen = await render(card(true), adult);
    expect(screen.getByTestId('next')).toBeOnTheScreen();
    for (const missing of ['Next step', next, 'Open lesson']) expect(screen.queryByText(missing, { includeHiddenElements: true })).toBeNull();
    await screen.update(card(false));
    for (const text of ['Next step', next, 'Open lesson']) expect(screen.getByText(text)).toBeOnTheScreen();
  });

  it('bilgi yokken cümle içeriğin yerine geçer', async () => {
    const screen = await render(<ReportCard title="Class 4B" nextStep={next} loading />, adult);
    await screen.update(
      <ReportCard title="Class 4B" nextStep={next} emptyText="The first report comes on Monday.">
        <Text>Old numbers</Text>
      </ReportCard>,
    );
    expect(screen.getByText('The first report comes on Monday.')).toBeOnTheScreen();
    expect(screen.queryByText('Old numbers')).toBeNull();
    await screen.update(<ReportCard title="Class 4B" nextStep={next} />);
    expect(screen.getByText('The report starts after the first lesson.')).toBeOnTheScreen();
    expect(screen.getByText(next)).toBeOnTheScreen();
  });
});
