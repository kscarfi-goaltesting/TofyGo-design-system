import { useState } from 'react';
import { AccessibilityInfo } from 'react-native';
import { act, fireEvent, waitFor } from '@testing-library/react-native';
import type { FormErrors } from '@ds/core';
import { getTokens } from '@ds/tokens/native';
import { render } from '../../test/render.tsx';
import { Button } from '../Button/Button.tsx';
import { Collapsible } from '../Collapsible/Collapsible.tsx';
import { Dialog } from '../Dialog/Dialog.tsx';
import { RevealContext } from '../internal/screen.ts';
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

  it('sonucu ekran söylüyorsa `savedMessage` boş verilir: ne söz ne ikon çizilir, duyuru da yapılmaz', async () => {
    const { container, getByRole, queryByText } = await render(one({ savedMessage: '' }), adult);
    const icons = () => container.queryAll((node) => node.type === 'RNSVGSvgView').length;
    const before = icons();
    await fireEvent.press(getByRole('button', { name: 'Save' }));
    expect(queryByText('Saving…')).toBeNull();
    expect(queryByText('Saved.')).toBeNull();
    expect(icons()).toBe(before);
    expect(say.mock.calls.map(([text]) => text)).not.toContain('');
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

  it('kaydederken ne yapıldığını uygulamanın sözü söyler', async () => {
    let done!: () => void;
    const { getByRole, getByText } = await render(one({ savingMessage: 'Sending the code…', onSubmit: () => new Promise<void>((resolve) => (done = resolve)) }), adult);
    await fireEvent.press(getByRole('button', { name: 'Save' }));
    getByText('Sending the code…');
    await act(async () => done());
    getByText('Saved.');
  });

  it('kapalı bölümdeki hatalı alan saklı kalmaz: içteki ve dıştaki bölüm açılır, sonra alana gidilir', async () => {
    const reveal = jest.fn();
    const onSubmit = jest.fn();
    const { getByRole, getByText, getByTestId } = await render(
      <RevealContext value={reveal}>
        <Form label="Plan" validate={() => ({ zone: 'Pick a time zone.' })} onSubmit={onSubmit} actions={<Button submit>Save</Button>}>
          <Collapsible label="Quiet hours">
            <Collapsible label="Time zone">
              <TextField label="Zone" name="zone" testID="zone" />
            </Collapsible>
          </Collapsible>
        </Form>
      </RevealContext>,
      adult,
    );
    expect(getByRole('button', { name: 'Quiet hours' })).toBeCollapsed();
    await fireEvent.press(getByRole('button', { name: 'Save' }));
    expect(getByRole('button', { name: 'Quiet hours' })).toBeExpanded();
    expect(getByRole('button', { name: 'Time zone' })).toBeExpanded();
    getByTestId('zone');
    getByText('Pick a time zone.', { includeHiddenElements: true });
    // Bölüm belirmeden yeri de yoktur.
    expect(reveal).not.toHaveBeenCalled();
    await act(async () => new Promise((next) => setTimeout(next, getTokens().motion.fade.duration + 50)));
    expect(reveal).toHaveBeenCalledTimes(1);
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('pencerenin içindeki form arkadaki ekranı değil pencereyi kaydırır', async () => {
    const behind = jest.fn();
    const { getByRole } = await render(
      <RevealContext value={behind}>
        <Dialog open onOpenChange={() => {}} title="Rename class">
          {one({ validate: () => ({ name: 'Write a name.' }) })}
        </Dialog>
      </RevealContext>,
      adult,
    );
    await waitFor(() => getByRole('button', { name: 'Save', includeHiddenElements: true }));
    await fireEvent.press(getByRole('button', { name: 'Save', includeHiddenElements: true }));
    expect(behind).not.toHaveBeenCalled();
  });
});
