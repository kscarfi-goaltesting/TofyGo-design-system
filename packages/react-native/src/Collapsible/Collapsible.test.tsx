import { fireEvent, userEvent } from '@testing-library/react-native';
import { StyleSheet } from 'react-native';
import { render } from '../../test/render.tsx';
import { Collapsible } from './Collapsible.tsx';

const user = userEvent.setup();

describe('Collapsible', () => {
  it('basınca açılır, yazısı değişir ve haber verir', async () => {
    const onOpenChange = jest.fn();
    const { getByRole, getByText, queryByText } = await render(
      <Collapsible label="Show the words" openLabel="Hide the words" onOpenChange={onOpenChange}>
        suitcase, ticket, map
      </Collapsible>,
    );
    expect(getByRole('button', { name: 'Show the words' })).toBeCollapsed();
    expect(queryByText('suitcase, ticket, map')).toBeNull();
    await user.press(getByRole('button', { name: 'Show the words' }));
    expect(getByRole('button', { name: 'Hide the words' })).toBeExpanded();
    expect(getByText('suitcase, ticket, map')).toBeTruthy();
    expect(onOpenChange.mock.calls).toEqual([[true]]);
  });

  it('denetimli kullanımda ekran belirler', async () => {
    const { getByRole, queryByText } = await render(<Collapsible label="Show more" open={false}>Text</Collapsible>);
    await user.press(getByRole('button', { name: 'Show more' }));
    expect(queryByText('Text')).toBeNull();
  });

  it('kelimenin ortasında biten satırda yazı küçülür', async () => {
    const lines = (...parts: [string, number][]) => ({ nativeEvent: { lines: parts.map(([text, width]) => ({ text, width })) } });
    const { getByText } = await render(<Collapsible label="Öğretmenlerinizin">Not</Collapsible>);
    const size = () => Number(StyleSheet.flatten(getByText('Öğretmenlerinizin').props.style).fontSize);
    const whole = size();
    await fireEvent(getByText('Öğretmenlerinizin'), 'textLayout', lines(['Öğretmenlerinizin', 160]));
    expect(size()).toBe(whole);
    await fireEvent(getByText('Öğretmenlerinizin'), 'textLayout', lines(['Öğretmenlerin', 124], ['izin', 34]));
    expect(size()).toBeLessThan(whole);
    expect(size()).toBeGreaterThanOrEqual(15);
  });
});
