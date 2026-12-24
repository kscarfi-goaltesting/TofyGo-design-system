import { badgeSizes } from '@tofygo/core';
import { CheckCircleIcon } from '@tofygo/icons';
import { getTokens } from '@tofygo/tokens/native';
import { StyleSheet, type ViewStyle } from 'react-native';
import { render } from '../../test/render.tsx';
import { Badge } from './Badge.tsx';

describe('Badge', () => {
  it('durumu kelimeyle söyler, dokunulan bir şey değildir', async () => {
    const { getByText, queryByRole } = await render(
      <Badge tone="correct" icon={CheckCircleIcon}>
        Done
      </Badge>,
    );
    expect(getByText('Done')).toBeOnTheScreen();
    expect(queryByRole('button')).toBeNull();
    expect(queryByRole('img')).toBeNull();
  });

  it('iki boy ölçekteki yükseklikte', async () => {
    const { getByTestId } = await render(
      <>
        {badgeSizes.map((size) => (
          <Badge key={size} size={size} testID={size}>
            Done
          </Badge>
        ))}
      </>,
    );
    expect(badgeSizes.map((size) => (StyleSheet.flatten(getByTestId(size).props.style) as ViewStyle).minHeight)).toEqual([28, 32]);
  });

  it('dizide daralmaz, kabını aşmaz', async () => {
    const { getByTestId } = await render(<Badge testID="badge">Not yet</Badge>);
    expect(getByTestId('badge')).toHaveStyle({ flexShrink: 0, maxWidth: '100%' });
  });

  it('koyu modda durumu kenar da söyler, ters zemin hep doludur', async () => {
    const t = getTokens({ theme: 'dark' });
    const { getByTestId } = await render(
      <>
        <Badge testID="state" tone="not-yet">
          Not yet
        </Badge>
        <Badge testID="inverse" tone="inverse">
          New
        </Badge>
      </>,
      { theme: 'dark' },
    );
    expect(getByTestId('state')).toHaveStyle({ borderColor: t.border.notYet });
    expect(getByTestId('inverse')).toHaveStyle({ backgroundColor: t.fill.inverse.default });
  });
});
