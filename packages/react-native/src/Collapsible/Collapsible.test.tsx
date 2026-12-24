import { userEvent } from '@testing-library/react-native';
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
});
