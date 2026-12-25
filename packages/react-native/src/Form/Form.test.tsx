import { useState } from 'react';
import { AccessibilityInfo } from 'react-native';
import { act, fireEvent } from '@testing-library/react-native';
import type { FormErrors } from '@ds/core';
import { render } from '../../test/render.tsx';
import { Button } from '../Button/Button.tsx';
import { TextField } from '../TextField/TextField.tsx';
import { Form, type FormProps } from './Form.tsx';

const adult = { audience: 'adult' } as const;

function ClassForm({ onSubmit = () => {}, ...props }: Partial<FormProps>) {
  const [name, setName] = useState('');
  const [mail, setMail] = useState('');
  const validate = (): FormErrors => ({ name: name ? undefined : 'Write a name.', mail: mail ? undefined : 'Write an address.' });
  return (
    <Form label="New class" validate={validate} onSubmit={onSubmit} actions={<Button submit>Save</Button>} {...props}>
      <TextField label="Class name" name="name" value={name} onChange={setName} testID="name" />
      <TextField label="Email" name="mail" value={mail} onChange={setMail} testID="mail" />
    </Form>
  );
}
const one = (props: Partial<FormProps> = {}) => (
  <Form label="Rename class" onSubmit={() => {}} actions={<Button submit>Save</Button>} {...props}>
    <TextField label="Class name" name="name" defaultValue="4B" testID="name" />
  </Form>
);

describe('Form', () => {
  const focus = jest.spyOn(AccessibilityInfo, 'sendAccessibilityEvent').mockImplementation(() => {});
  const say = jest.spyOn(AccessibilityInfo, 'announceForAccessibilityWithOptions').mockImplementation(() => {});
  beforeEach(() => {
    focus.mockClear();
    say.mockClear();
  });

  it('gönderilene kadar susar; çok hatada imleç listenin başlığına gider', async () => {
    const onSubmit = jest.fn();
    const { getByRole, getByText, queryByText } = await render(<ClassForm onSubmit={onSubmit} />, adult);
    expect(queryByText(/things to fix/)).toBeNull();
    await fireEvent.press(getByRole('button', { name: 'Save' }));
    expect(onSubmit).not.toHaveBeenCalled();
    getByText('2 things to fix');
    expect(focus).toHaveBeenCalledTimes(1);
    // İmleç başlıktadır; aynı söz bir de duyurulmaz.
    expect(say.mock.calls.flat()).not.toContain('2 things to fix');
  });

  it('düzelen alanın hatası kalkar, listedeki satırı yerinde tik alır; yazarken yeni hata çıkmaz', async () => {
    const { getByRole, getByText, getAllByText, getByTestId } = await render(<ClassForm />, adult);
    await fireEvent.press(getByRole('button', { name: 'Save' }));
    expect(getAllByText('Write a name.', { includeHiddenElements: true })).toHaveLength(2);
    await fireEvent.changeText(getByTestId('name'), 'Blue Whales');
    expect(getAllByText('Write a name.', { includeHiddenElements: true })).toHaveLength(1);
    getByRole('button', { name: /Class name.*Write a name\..*Fixed/ });
    getByText('1 thing to fix');
    await fireEvent.changeText(getByTestId('name'), '');
    expect(getAllByText('Write a name.', { includeHiddenElements: true })).toHaveLength(1);
  });

  it('tek hatada liste çizilmez, cümle alanın altındadır', async () => {
    const { getByRole, getAllByText, queryByText } = await render(one({ validate: () => ({ name: 'Write a name.' }) }), adult);
    await fireEvent.press(getByRole('button', { name: 'Save' }));
    expect(getAllByText('Write a name.', { includeHiddenElements: true })).toHaveLength(1);
    expect(queryByText(/to fix/)).toBeNull();
  });

  it('kayıt sürerken bekler, bitince sonucu söyler; değer değişince söz kalkar', async () => {
    let done!: () => void;
    const onSubmit = jest.fn(() => new Promise<void>((resolve) => (done = resolve)));
    const { getByRole, getByText, queryByText, getByTestId } = await render(one({ onSubmit }), adult);
    await fireEvent.press(getByRole('button', { name: 'Save' }));
    await fireEvent.press(getByRole('button', { name: /Save|Loading/ }));
    expect(onSubmit).toHaveBeenCalledTimes(1);
    getByText('Saving…');
    await act(async () => done());
    getByText('Saved.');
    expect(say.mock.calls.map(([text]) => text)).toEqual(['Saving…', 'Saved.']);
    await fireEvent.changeText(getByTestId('name'), '4C');
    expect(queryByText('Saved.')).toBeNull();
  });

  it('sunucunun döndürdüğü hata alanına yazılır, alanı olmayan hata listede okunur', async () => {
    const { getByRole, getAllByText, getByText, getAllByRole } = await render(one({ onSubmit: () => ({ name: 'This name is taken.', seats: 'The class is full.' }) }), adult);
    await fireEvent.press(getByRole('button', { name: 'Save' }));
    expect(getAllByText('This name is taken.', { includeHiddenElements: true })).toHaveLength(2);
    getByText('The class is full.');
    // Kaydet butonu ve götürdüğü yer olan tek satır.
    expect(getAllByRole('button')).toHaveLength(2);
  });

  it('formun adı vardır', async () => {
    const { getByTestId } = await render(one({ testID: 'form' }), adult);
    expect(getByTestId('form').props).toMatchObject({ role: 'form', 'aria-label': 'Rename class' });
  });
});
