import { userEvent } from '@testing-library/react-native';
import { PrinterIcon } from '@tofygo/icons';
import { render } from '../../test/render.tsx';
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
});
