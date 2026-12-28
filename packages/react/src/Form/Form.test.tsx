import type { FormErrors } from '@ds/core';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { Button } from '../Button/Button.tsx';
import { Collapsible } from '../Collapsible/Collapsible.tsx';
import { Select } from '../Select/Select.tsx';
import { TextField } from '../TextField/TextField.tsx';
import { Form, type FormProps } from './Form.tsx';

const adult = { audience: 'adult' } as const;

function ClassForm({ onSubmit = () => {}, ...props }: Partial<FormProps>) {
  const [name, setName] = useState('');
  const [level, setLevel] = useState('');
  const validate = (): FormErrors => ({ name: name ? undefined : 'Write a name.', level: level ? undefined : 'Pick a level.' });
  return (
    <Form label="New class" validate={validate} onSubmit={onSubmit} actions={<Button submit>Save</Button>} {...props}>
      <TextField label="Class name" name="name" value={name} onChange={setName} />
      <Select label="Level" name="level" options={[{ value: 'one', label: 'One' }]} value={level} onChange={setLevel} />
    </Form>
  );
}

describe('Form', () => {
  it('gönderilene kadar susar; çok hatada odak listeye gider, satır alanına götürür', async () => {
    const onSubmit = vi.fn();
    const { getByRole, container } = await render(<ClassForm onSubmit={onSubmit} />, adult);
    expect(container.querySelector('.ds-error-summary')).toBeNull();
    await getByRole('button', { name: 'Save' }).click();
    expect(onSubmit).not.toHaveBeenCalled();
    await expect.element(getByRole('group', { name: '2 things to fix' })).toHaveFocus();
    await getByRole('button', { name: 'Class name Write a name.' }).click();
    await expect.element(getByRole('textbox', { name: 'Class name' })).toHaveFocus();
  });

  it('düzelen alanın hatası kalkar, listedeki satırı yerinde tik alır; yazarken yeni hata çıkmaz', async () => {
    const { getByRole, container } = await render(<ClassForm />, adult);
    await getByRole('button', { name: 'Save' }).click();
    const list = container.querySelector('.ds-error-summary')!;
    await expect.poll(() => container.getAnimations({ subtree: true }).length).toBe(0);
    const [height, top] = [list.clientHeight, getByRole('textbox', { name: 'Class name' }).element().getBoundingClientRect().top];
    await getByRole('textbox', { name: 'Class name' }).fill('Blue Whales');
    await expect.element(getByRole('button', { name: 'Class name Write a name. Fixed' })).toBeVisible();
    await expect.element(getByRole('group', { name: '1 thing to fix' })).toBeVisible();
    await expect.element(getByRole('textbox', { name: 'Class name' })).not.toHaveAttribute('aria-invalid');
    // Yazılan alan parmağın altında yer değiştirmez.
    expect([list.clientHeight, getByRole('textbox', { name: 'Class name' }).element().getBoundingClientRect().top]).toEqual([height, top]);
    await getByRole('textbox', { name: 'Class name' }).fill('');
    await expect.element(getByRole('textbox', { name: 'Class name' })).not.toHaveAttribute('aria-invalid');
  });

  it('tek hatada liste çizilmez, odak alana gider', async () => {
    const { getByRole, container } = await render(
      <Form label="Rename class" validate={() => ({ name: 'Write a name.' })} onSubmit={() => {}} actions={<Button submit>Save</Button>}>
        <TextField label="Class name" name="name" />
      </Form>,
      adult,
    );
    await getByRole('button', { name: 'Save' }).click();
    await expect.element(getByRole('textbox', { name: 'Class name' })).toHaveFocus();
    await expect.element(getByRole('textbox', { name: 'Class name' })).toHaveAccessibleDescription('Write a name.');
    expect(container.querySelector('.ds-error-summary')).toBeNull();
  });

  it('Enter gönderir; kayıt sürerken bekler, bitince sonucu söyler', async () => {
    let done!: () => void;
    const onSubmit = vi.fn(() => new Promise<void>((resolve) => (done = resolve)));
    const { getByRole, getByText } = await render(
      <Form label="Rename class" onSubmit={onSubmit} actions={<Button submit>Save</Button>}>
        <TextField label="Class name" name="name" defaultValue="4B" />
      </Form>,
      adult,
    );
    await userEvent.click(getByRole('textbox', { name: 'Class name' }));
    await userEvent.keyboard('{Enter}{Enter}');
    expect(onSubmit).toHaveBeenCalledTimes(1);
    await expect.element(getByText('Saving…')).toBeInTheDocument();
    done();
    await expect.element(getByText('Saved.')).toBeInTheDocument();
    // Değer değişince söz kalkar: artık kaydedilmiş hâli bu değildir.
    await getByRole('textbox', { name: 'Class name' }).fill('4C');
    await expect.poll(() => document.querySelector('.ds-form .ds-field__said:not([inert])')).toBeNull();
  });

  it('sonucu ekran söylüyorsa `savedMessage` boş verilir: söz çizilmez', async () => {
    const onSubmit = vi.fn();
    const { container, getByRole } = await render(
      <Form label="Rename class" onSubmit={onSubmit} savedMessage="" actions={<Button submit>Save</Button>}>
        <TextField label="Class name" name="name" defaultValue="4B" />
      </Form>,
      adult,
    );
    const height = () => container.querySelector('.ds-form')!.getBoundingClientRect().height;
    const before = height();
    await getByRole('button', { name: 'Save' }).click();
    await expect.poll(() => onSubmit.mock.calls.length).toBe(1);
    await expect.poll(() => container.querySelector('.ds-form .ds-field__said:not([inert])')).toBeNull();
    expect(height()).toBe(before);
  });

  it('kaydedilemezse yazılanlar durur ve yeniden denenir', async () => {
    const quiet = vi.spyOn(console, 'error').mockImplementation(() => {});
    const onSubmit = vi.fn(() => Promise.reject(new Error('Örnek: bağlantı yok')));
    const { getByRole, getByText } = await render(
      <Form label="Rename class" onSubmit={onSubmit} failedMessage="Not saved. Check your connection." actions={<Button submit>Save</Button>}>
        <TextField label="Class name" name="name" defaultValue="4B" />
      </Form>,
      adult,
    );
    window.addEventListener('error', (event) => event.preventDefault(), { once: true });
    await getByRole('button', { name: 'Save' }).click();
    await expect.element(getByText('Not saved. Check your connection.')).toBeInTheDocument();
    await expect.element(getByRole('textbox', { name: 'Class name' })).toHaveValue('4B');
    quiet.mockRestore();
  });

  it('sunucunun döndürdüğü hata alanına yazılır, alanı olmayan hata listede okunur', async () => {
    const { getByRole, getByText, container } = await render(
      <Form label="Join" onSubmit={() => ({ code: 'This code is taken.', seats: 'The class is full.' })} actions={<Button submit>Save</Button>}>
        <TextField label="Code" name="code" defaultValue="4B" />
      </Form>,
      adult,
    );
    await getByRole('button', { name: 'Save' }).click();
    await expect.element(getByRole('textbox', { name: 'Code' })).toHaveAccessibleDescription('This code is taken.');
    await expect.element(getByText('The class is full.')).toBeVisible();
    // Alanı olmayan hata başta durur ve basılmaz.
    expect([...container.querySelectorAll('.ds-error-summary__row')].map((row) => row.tagName)).toEqual(['DIV', 'BUTTON']);
  });

  it('durum olarak gelen hata da alanına yazılır; sayfayla birlikte gelen odağı almaz, sonradan gelen alır', async () => {
    const form = (errors: FormErrors) => (
      <Form label="Join" onSubmit={() => {}} errors={errors} actions={<Button submit>Save</Button>}>
        <TextField label="Code" name="code" defaultValue="4B" />
        <TextField label="Email" name="mail" defaultValue="ada" />
      </Form>
    );
    const { getByRole, update } = await render(form({ code: 'This code is taken.', mail: 'Add the part after @.' }), adult);
    await expect.element(getByRole('button', { name: 'Code This code is taken.' })).toBeVisible();
    expect(document.activeElement).toBe(document.body);
    await update(form({ code: 'This code is old.', mail: 'Add the part after @.' }));
    await expect.element(getByRole('group', { name: '2 things to fix' })).toHaveFocus();
    await expect.element(getByRole('textbox', { name: 'Code' })).toHaveAccessibleDescription('This code is old.');
  });

  it('`required` yazılıp boş kalan alan bizim cümlemizle söylenir', async () => {
    const onSubmit = vi.fn();
    const { getByRole } = await render(
      <Form label="Rename class" onSubmit={onSubmit} actions={<Button submit>Save</Button>}>
        <TextField label="Class name" name="name" required />
      </Form>,
      adult,
    );
    await getByRole('button', { name: 'Save' }).click();
    await expect.element(getByRole('textbox', { name: 'Class name' })).toHaveAccessibleDescription('Fill this in.');
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('hata listesi geniş formda da alanlar kadar geniştir', async () => {
    await page.viewport(1280, 900);
    const { getByRole, container } = await render(<ClassForm />, adult);
    await getByRole('button', { name: 'Save' }).click();
    const width = (selector: string) => container.querySelector(selector)!.getBoundingClientRect().width;
    expect(width('.ds-error-summary')).toBe(width('.ds-field'));
    await page.viewport(390, 800);
  });

  it('erişilebilirlik kurallarına uyar', async () => {
    const { getByRole, container } = await render(<ClassForm />, adult);
    await getByRole('button', { name: 'Save' }).click();
    await expect.element(getByRole('group', { name: '2 things to fix' })).toBeVisible();
    await expectNoAxeProblems(container);
  });

  it('kaydederken ne yapıldığını uygulamanın sözü söyler', async () => {
    let done!: () => void;
    const { getByRole, getByText } = await render(
      <Form label="Sign in" savingMessage="Sending the code…" onSubmit={() => new Promise<void>((resolve) => (done = resolve))} actions={<Button submit>Send</Button>}>
        <TextField label="Email" name="email" defaultValue="deniz@example.com" />
      </Form>,
      adult,
    );
    await getByRole('button', { name: 'Send' }).click();
    await expect.element(getByText('Sending the code…')).toBeVisible();
    done();
    await expect.element(getByText('Saved.')).toBeVisible();
  });

  it('kapalı bölümdeki hatalı alan saklı kalmaz: içteki ve dıştaki bölüm açılır, odak alana gider', async () => {
    const onSubmit = vi.fn();
    const { getByRole } = await render(
      <Form label="Plan" validate={() => ({ zone: 'Pick a time zone.' })} onSubmit={onSubmit} actions={<Button submit>Save</Button>}>
        <Collapsible label="Quiet hours">
          <Collapsible label="Time zone">
            <TextField label="Zone" name="zone" />
          </Collapsible>
        </Collapsible>
      </Form>,
      adult,
    );
    await getByRole('button', { name: 'Save' }).click();
    await expect.element(getByRole('textbox', { name: 'Zone' })).toHaveFocus();
    await expect.element(getByRole('button', { name: 'Quiet hours' })).toHaveAttribute('aria-expanded', 'true');
    await expect.element(getByRole('button', { name: 'Time zone' })).toHaveAttribute('aria-expanded', 'true');
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('hatalı alan altındaki cümleyle birlikte görünür', async () => {
    const { getByRole, getByText, getByTestId } = await render(
      <div data-testid="screen" style={{ blockSize: 260, overflow: 'auto' }}>
        <Form label="Rename class" validate={() => ({ name: 'Write a name.' })} onSubmit={() => {}}>
          <Button submit>Save</Button>
          <div style={{ blockSize: 400 }} />
          <TextField label="Class name" name="name" />
          <div style={{ blockSize: 400 }} />
        </Form>
      </div>,
      adult,
    );
    await getByRole('button', { name: 'Save' }).click();
    await expect.element(getByRole('textbox', { name: 'Class name' })).toHaveFocus();
    const gap = () => getByTestId('screen').element().getBoundingClientRect().bottom - getByText('Write a name.').element().getBoundingClientRect().bottom;
    await expect.poll(gap).toBeGreaterThanOrEqual(0);
  });
});
