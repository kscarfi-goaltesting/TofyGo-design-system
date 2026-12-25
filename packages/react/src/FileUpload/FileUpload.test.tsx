import { useState } from 'react';
import { page, userEvent } from 'vitest/browser';
import { describe, expect, it, vi } from 'vitest';
import { resetWarnings, type UploadItem } from '@ds/core';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { ActionBar } from '../ActionBar/ActionBar.tsx';
import { Button } from '../Button/Button.tsx';
import { SafeAreaScreen } from '../SafeAreaScreen/SafeAreaScreen.tsx';
import { TextField } from '../TextField/TextField.tsx';
import { FileUpload } from './FileUpload.tsx';

const adult = { audience: 'adult' } as const;
const csv = (name = 'class-list.csv', bytes = 12) => new File(['x'.repeat(bytes)], name, { type: 'text/csv' });
const inputOf = (container: Element) => container.querySelector<HTMLInputElement>('input[type="file"]')!;
const drop = (container: Element, files: File[]) => {
  const dataTransfer = new DataTransfer();
  for (const file of files) dataTransfer.items.add(file);
  const zone = container.querySelector('.ds-file-upload__zone')!;
  for (const type of ['dragenter', 'dragover']) zone.dispatchEvent(new DragEvent(type, { bubbles: true, cancelable: true, dataTransfer }));
  return { over: zone, drop: () => zone.dispatchEvent(new DragEvent('drop', { bubbles: true, cancelable: true, dataTransfer })) };
};
const items: UploadItem[] = [
  { id: 'a', name: 'grade-3.csv', bytes: 2048, state: 'done' },
  { id: 'b', name: 'grade-4.csv', bytes: 4096, state: 'loading', progress: 0.5 },
  { id: 'c', name: 'grade-5.csv', bytes: 4096, state: 'failed' },
];

describe('FileUpload', () => {
  it('gerçek bir dosya girişidir; adını, sınırlarını ve açıklamasını söyler', async () => {
    const { container, getByLabelText } = await render(<FileUpload label="Class list" description="One row for each student." accept={['.csv', 'application/pdf']} maxBytes={10 * 1024 * 1024} onPick={() => {}} />, adult);
    const input = getByLabelText('Class list');
    await expect.element(input).toHaveAttribute('type', 'file');
    await expect.element(input).toHaveAttribute('accept', '.csv,application/pdf');
    await expect.element(input).toHaveAccessibleDescription('One row for each student. CSV or PDF · Up to 10\u00a0MB');
    await expectNoAxeProblems(container);
  });

  it.each(['light', 'dark'] as const)('dosya yerinin zemini öbür alanlarınkiyle aynıdır, kapalıyken de; içindeki buton basılınca da zeminden ayrılır (%s)', async (theme) => {
    const { container } = await render(
      <>
        <TextField label="Class" />
        <FileUpload label="Class list" onPick={() => {}} />
        <TextField label="School" disabled />
        <FileUpload label="School list" disabled onPick={() => {}} />
      </>,
      { ...adult, theme },
    );
    const [open, closed] = container.querySelectorAll('.ds-file-upload__zone');
    const [field, closedField] = container.querySelectorAll('.ds-field__box');
    const ground = (element: Element, layer?: string) => getComputedStyle(element, layer).backgroundColor;
    expect(ground(open!)).toBe(ground(field!));
    expect(ground(closed!)).toBe(ground(closedField!));
    expect([ground(open!), ground(open!, '::before')]).not.toContain(ground(open!.querySelector('.ds-file-upload__choose')!));
  });

  it.each(['100%', '200%'])('içindeki buton Button ile aynı boydadır, yazısı kenarına değmez: yazı %s', async (scale) => {
    document.documentElement.style.fontSize = scale;
    try {
      const { container } = await render(
        <>
          <Button size="sm">Choose a file</Button>
          <FileUpload label="Class list" onPick={() => {}} />
          <Button size="md">Choose a file</Button>
          <FileUpload label="Word list" size="lg" onPick={() => {}} />
        </>,
        adult,
      );
      const heights = (selector: string) => [...container.querySelectorAll(selector)].map((element) => Math.round(element.getBoundingClientRect().height));
      expect(heights('.ds-file-upload__choose')).toEqual(heights('.ds-button'));
    } finally {
      document.documentElement.style.fontSize = '';
    }
  });

  it('seçilen dosya uygulamaya gider, uymayan dosya ne yapılacağını söyler', async () => {
    const onPick = vi.fn();
    const { container, getByLabelText } = await render(<FileUpload label="Class list" multiple accept={['.csv']} maxBytes={100} onPick={onPick} />, adult);
    await userEvent.upload(inputOf(container), [csv(), csv('photo.png'), csv('huge.csv', 200)]);
    expect(onPick).toHaveBeenCalledExactlyOnceWith([expect.objectContaining({ name: 'class-list.csv', bytes: 12, file: expect.any(File) })]);
    await expect.element(getByLabelText('Class list')).toHaveAccessibleDescription('CSV · Up to 100\u00a0B photo.png is another file type. Choose CSV. huge.csv is over 100\u00a0B. Choose a smaller file.');
    await userEvent.upload(inputOf(container), [csv()]);
    await expect.element(getByLabelText('Class list')).toHaveAccessibleDescription('CSV · Up to 100\u00a0B');
  });

  it('dosya üstüne gelince alan ne olacağını söyler, bırakılan dosya alınır', async () => {
    const onPick = vi.fn();
    const { container, update } = await render(<FileUpload label="Class list" onPick={onPick} />, adult);
    const first = drop(container, [csv()]);
    await expect.element(page.elementLocator(first.over)).toHaveAttribute('data-over');
    first.drop();
    await expect.element(page.elementLocator(first.over)).not.toHaveAttribute('data-over');
    expect(onPick).toHaveBeenCalledOnce();
    await update(<FileUpload label="Class list" disabled onPick={onPick} />);
    drop(container, [csv()]).drop();
    expect(onPick).toHaveBeenCalledOnce();
    expect(inputOf(container).disabled).toBe(true);
    // Kapalı alan dosyayı buraya bırakmayı önermez.
    expect(container.querySelector('.ds-file-upload__drop')).toBeNull();
  });

  it('odaklanınca kenarı ve halkası da görünür: üstte ekranın ucunda, altta yapışkan çubuğun önünde', async () => {
    await page.viewport(390, 664);
    const far = <div style={{ blockSize: 900 }} />;
    const { container } = await render(
      <SafeAreaScreen
        footer={
          <ActionBar testID="bar">
            <Button>Save</Button>
          </ActionBar>
        }
      >
        {far}
        <FileUpload label="Class list" onPick={() => {}} />
        {far}
      </SafeAreaScreen>,
      adult,
    );
    const input = inputOf(container);
    const zone = input.parentElement!;
    const box = () => zone.getBoundingClientRect();
    const bar = page.getByTestId('bar').element().getBoundingClientRect().top;
    await userEvent.tab();
    const { outlineOffset, outlineWidth } = getComputedStyle(zone);
    const ring = parseFloat(outlineOffset) + parseFloat(outlineWidth);
    for (const [hide, shown] of [
      [() => box().bottom - bar - 40, () => bar - box().bottom],
      [() => box().top + 40, () => box().top],
    ] as const) {
      input.blur();
      window.scrollBy(0, hide());
      input.focus();
      // Tarayıcı kutuları kesirli çizer: yarım piksele kadar pay bırakılır.
      await expect.poll(shown).toBeGreaterThan(ring - 0.5);
    }
    window.scrollTo(0, 0);
    await page.viewport(414, 896);
  });

  it('tek dosyalık alana iki dosya bırakılınca ilki alınır, sınır söylenir', async () => {
    const onPick = vi.fn();
    const { container, getByText } = await render(<FileUpload label="Class list" onPick={onPick} />, adult);
    drop(container, [csv(), csv('second.csv')]).drop();
    expect(onPick).toHaveBeenCalledExactlyOnceWith([expect.objectContaining({ name: 'class-list.csv' })]);
    await expect.element(getByText('You can add up to 1 file.')).toBeVisible();
  });

  it('her dosya bir satırdır: süren iş çubukla, yarıda kalan cümleyle ve yeniden dene butonuyla', async () => {
    const onRetry = vi.fn();
    const onRemove = vi.fn();
    const { container, getByRole, getByText } = await render(<FileUpload label="Class list" multiple files={items} onPick={() => {}} onRetry={onRetry} onRemove={onRemove} />, adult);
    expect(getByRole('listitem').elements()).toHaveLength(3);
    await expect.element(getByRole('progressbar', { name: 'Uploading grade-4.csv' })).toHaveAttribute('aria-valuenow', '0.5');
    await expect.element(getByText('2 / 4 KB')).toBeVisible();
    await expect.element(getByText('grade-5.csv stopped halfway. Try again.')).toBeVisible();
    await userEvent.click(getByRole('button', { name: 'Try again: grade-5.csv' }));
    expect(onRetry).toHaveBeenCalledExactlyOnceWith('c');
    await userEvent.click(getByRole('button', { name: 'Remove grade-3.csv' }));
    expect(onRemove).toHaveBeenCalledExactlyOnceWith('a');
    await expect.poll(() => container.getAnimations({ subtree: true }).filter((animation) => animation.effect?.getTiming().iterations === 1).length).toBe(0);
    await expectNoAxeProblems(container);
  });

  it('biten dosya duyurulur; dosya kaldırılınca odak sıradakine, sonra alana geçer', async () => {
    const App = () => {
      const [files, setFiles] = useState(items.slice(0, 2));
      return (
        <>
          <button type="button" onClick={() => setFiles((now) => now.map((file) => ({ ...file, state: 'done' })))}>
            Finish
          </button>
          <FileUpload label="Class list" files={files} onPick={() => {}} onRemove={(id) => setFiles((now) => now.filter((file) => file.id !== id))} />
        </>
      );
    };
    const { getByRole, getByText, container } = await render(<App />, adult);
    expect(inputOf(container)).toBeNull();
    await userEvent.click(getByRole('button', { name: 'Finish' }));
    await expect.element(getByText('grade-4.csv is uploaded.')).toBeInTheDocument();
    (getByRole('button', { name: 'Remove grade-3.csv' }).element() as HTMLElement).focus();
    await userEvent.keyboard('{Enter}');
    await expect.element(getByRole('button', { name: 'Remove grade-4.csv' })).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect.poll(() => document.activeElement).toBe(inputOf(container));
  });

  it('çocuk ekranında geliştiriciyi uyarır, yetişkin ekranında susar', async () => {
    resetWarnings();
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    await render(<FileUpload label="Word list" onPick={() => {}} />, { audience: 'adult' });
    expect(warn).not.toHaveBeenCalled();
    await render(<FileUpload label="Word list" onPick={() => {}} />);
    expect(warn).toHaveBeenCalledOnce();
    warn.mockRestore();
  });
});
