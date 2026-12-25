import type { ReactNode } from 'react';
import { afterEach, describe, it } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from '../../test/render.tsx';
import { ActionBar } from '../ActionBar/ActionBar.tsx';
import { Button } from '../Button/Button.tsx';
import { Combobox } from '../Combobox/Combobox.tsx';
import { FileUpload } from '../FileUpload/FileUpload.tsx';
import { NumberInput } from '../NumberInput/NumberInput.tsx';
import { SafeAreaScreen } from '../SafeAreaScreen/SafeAreaScreen.tsx';
import { SearchField } from '../SearchField/SearchField.tsx';
import { Select } from '../Select/Select.tsx';
import { Textarea } from '../Textarea/Textarea.tsx';
import { TextField } from './TextField.tsx';

const options = ['Ankara', 'Van'].map((label) => ({ value: label, label }));
const kinds: Record<string, (label: string) => ReactNode> = {
  'TextField md': (label) => <TextField label={label} />,
  'TextField xl': (label) => <TextField label={label} size="xl" />,
  Textarea: (label) => <Textarea label={label} />,
  SearchField: (label) => <SearchField label={label} />,
  NumberInput: (label) => <NumberInput label={label} />,
  Select: (label) => <Select label={label} options={options} />,
  Combobox: (label) => <Combobox label={label} options={options} />,
  FileUpload: (label) => <FileUpload label={label} onPick={() => {}} />,
};
const frames = (count: number) => new Promise<void>((done) => { const next = (left: number) => (left ? requestAnimationFrame(() => next(left - 1)) : done()); next(count); });

describe('ölçüm', () => {
  afterEach(async () => {
    window.scrollTo(0, 0);
    await page.viewport(390, 800);
  });
  for (const [name, draw] of Object.entries(kinds))
    it(name, async () => {
      await page.viewport(390, 664);
      await render(
        <SafeAreaScreen footer={<ActionBar testID="bar"><Button>Save</Button></ActionBar>}>
          {Array.from({ length: 14 }, (_, index) => <div key={index}>{draw(`Field ${index + 1}`)}</div>)}
        </SafeAreaScreen>,
        { audience: 'adult' },
      );
      if (import.meta.env.VITE_PROPOSAL !== 'no') {
        const style = document.createElement('style');
        style.textContent = '.ds-field__control { --_ring: calc((var(--_height) - 1lh) / 2 + var(--ds-offset-focus) + var(--ds-line-width-focus)); scroll-margin-block: var(--_ring) var(--_pinned, var(--_ring)); }';
        document.head.append(style);
      }
      const bar = page.getByTestId('bar').element();
      const boxOf = () => document.activeElement!.closest('.ds-field__box, .ds-file-upload__zone') ?? document.activeElement!;
      const root = getComputedStyle(document.documentElement);
      const px = (value: string) => parseFloat(value);
      const ring = px(root.getPropertyValue('--ds-offset-focus')) + px(root.getPropertyValue('--ds-line-width-focus'));
      const gaps: number[] = [];
      (document.activeElement as HTMLElement | null)?.blur();
      for (let step = 0; step < 14; step++) {
        await userEvent.keyboard('{Tab}');
        await frames(3);
        if (bar.contains(document.activeElement)) break;
        gaps.push(Math.round((bar.getBoundingClientRect().top - boxOf().getBoundingClientRect().bottom - ring) * 10) / 10);
      }
      const back: number[] = [];
      for (let step = 0; step < 13; step++) {
        await userEvent.keyboard('{Shift>}{Tab}{/Shift}');
        await frames(3);
        back.push(Math.round((boxOf().getBoundingClientRect().top - ring) * 10) / 10);
      }
      // Hataya kaydırma: alan çubuğun altındayken koddan odaklanır.
      window.scrollTo(0, 0);
      await frames(2);
      const controls = [...document.querySelectorAll<HTMLElement>('.ds-field__control, input[type="file"], button[role="combobox"], .ds-field__box button')].filter((item) => item.getBoundingClientRect().bottom > bar.getBoundingClientRect().top);
      controls[0]?.focus();
      await frames(3);
      const jump = Math.round((bar.getBoundingClientRect().top - boxOf().getBoundingClientRect().bottom - ring) * 10) / 10;
      throw new Error(`OLCUM ${name}: halka-cubuk en az ${Math.min(...gaps)} (${gaps.slice(-8).join(', ')}); yukarı en az ${Math.min(...back)}; kod odağı ${jump}; halka ${ring}`);
    });
});
