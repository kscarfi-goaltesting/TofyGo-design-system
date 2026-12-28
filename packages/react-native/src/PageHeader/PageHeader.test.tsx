import type { ReactElement } from 'react';
import { userEvent } from '@testing-library/react-native';
import type { TestInstance } from 'test-renderer';
import { hasCharacter } from '@ds/brand';
import { PrinterIcon } from '@ds/icons';
import { getTokens } from '@ds/tokens/native';
import { render } from '../../test/render.tsx';
import { styleOf } from '../../test/style-of.ts';
import { Button } from '../Button/Button.tsx';
import { CharacterStage } from '../CharacterStage/CharacterStage.tsx';
import { IconButton } from '../IconButton/IconButton.tsx';
import { PageHeader } from './PageHeader.tsx';

const user = userEvent.setup();

describe('PageHeader', () => {
  it('başlığı, geri butonu ve tek yan işi vardır', async () => {
    const onBack = jest.fn();
    const { getByRole, getByText } = await render(<PageHeader title="Deniz" description="Eight weeks." onBack={onBack} backLabel="Back to Class 4B" action={<IconButton icon={PrinterIcon} label="Print" />} />);
    expect(getByRole('heading', { name: 'Deniz' })).toBeTruthy();
    expect(getByText('Eight weeks.')).toBeTruthy();
    expect(getByRole('button', { name: 'Print' })).toBeTruthy();
    await user.press(getByRole('button', { name: 'Back to Class 4B' }));
    expect(onBack).toHaveBeenCalledTimes(1);
  });

  it('dönülecek yer yoksa geri butonu çizilmez; adı verilmezse "Back" okunur', async () => {
    const { queryByRole, getByRole, update } = await render(<PageHeader title="Hi, Deniz!" />);
    expect(queryByRole('button')).toBeNull();
    await update(<PageHeader title="Hi, Deniz!" onBack={() => {}} />);
    expect(getByRole('button', { name: 'Back' })).toBeTruthy();
  });

  it('karakter ekranın iki bölümü arasındaki boşluğu aşar, alttaki parçanın kenarına basar', async () => {
    const { getByTestId } = await render(<PageHeader title="Games" character={<CharacterStage motion="hello" grounded paused testID="character" />} testID="header" />);
    const header = getByTestId('header');
    if (!hasCharacter) return expect(header.children).toHaveLength(1);
    const { marginBottom } = styleOf(header.children.at(-1) as TestInstance);
    expect(marginBottom).toBe(-(getTokens().safeAreaScreen.gap + Number(styleOf(header).paddingVertical)));
  });

  it('karakterle duran başlık yapışmaz, sayfayla kayar', async () => {
    const { getByTestId } = await render(<PageHeader sticky title="Games" character={<CharacterStage motion="hello" grounded paused />} testID="header" />);
    // Yapışan başlık kayan içeriğin üstünde durur, bu yüzden katman ister.
    expect(styleOf(getByTestId('header')).zIndex).toBe(hasCharacter ? undefined : 1);
  });

  it('zeminsiz yan ikon alt satıra inse de sağ kenarda durur; yazılı buton başlığın altından başlar', async () => {
    const side = async (action: ReactElement) => {
      const { getByTestId, unmount } = await render(<PageHeader title="Deniz" action={action} testID="header" />);
      const { marginLeft, marginRight } = styleOf(getByTestId('header').children.at(-1) as TestInstance);
      await unmount();
      return { marginLeft, marginRight };
    };
    expect(await side(<IconButton icon={PrinterIcon} label="Print" />)).toEqual({ marginLeft: 'auto', marginRight: expect.any(Number) });
    expect(await side(<Button size="md">Print all</Button>)).toEqual({ marginLeft: undefined, marginRight: undefined });
  });
});
