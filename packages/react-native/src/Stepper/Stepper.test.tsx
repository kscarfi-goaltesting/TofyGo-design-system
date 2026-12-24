import { fireEvent } from '@testing-library/react-native';
import { render } from '../../test/render.tsx';
import { Stepper } from './Stepper.tsx';

const steps = [
  { id: 'class', label: 'Name your class' },
  { id: 'children', label: 'Add the children', description: 'Two letters are enough' },
  { id: 'letter', label: 'Print the letter' },
];
const layout = (width: number) => ({ nativeEvent: { layout: { width, height: 80, x: 0, y: 0 } } });

describe('Stepper', () => {
  it('her adım sırası, adı ve hâliyle okunur', async () => {
    const { getByLabelText } = await render(<Stepper label="Set up" steps={steps} current="children" />);
    expect(getByLabelText('Set up')).toBeTruthy();
    expect(getByLabelText('Step 1 of 3, Name your class, Done')).toBeTruthy();
    expect(getByLabelText('Step 2 of 3, Add the children, Two letters are enough, You are here')).toBeTruthy();
    expect(getByLabelText('Step 3 of 3, Print the letter, Later')).toBeTruthy();
  });

  it('dar kapta yalnızca bulunulan adımın adı yazar, geniş kapta hepsi', async () => {
    const hidden = { includeHiddenElements: true };
    const { getByTestId, queryByText } = await render(<Stepper label="Set up" steps={steps} current="children" testID="steps" />);
    await fireEvent(getByTestId('steps'), 'layout', layout(358));
    expect(queryByText('Add the children', hidden)).toBeTruthy();
    expect(queryByText('Print the letter', hidden)).toBeNull();
    await fireEvent(getByTestId('steps'), 'layout', layout(900));
    expect(queryByText('Print the letter', hidden)).toBeTruthy();
  });

  it('hepsi bitince son adımda "Done" yazar', async () => {
    const hidden = { includeHiddenElements: true };
    const { getByTestId, getByText, getByLabelText } = await render(<Stepper label="Set up" steps={steps} current="letter" done testID="steps" />);
    await fireEvent(getByTestId('steps'), 'layout', layout(358));
    expect(getByText('Done', hidden)).toBeTruthy();
    expect(getByLabelText('Step 3 of 3, Print the letter, Done')).toBeTruthy();
  });
});
