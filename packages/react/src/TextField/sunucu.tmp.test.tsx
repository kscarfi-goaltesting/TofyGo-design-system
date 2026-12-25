import type { ReactElement } from 'react';
import { hydrateRoot, type Root } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { act } from 'react';
import { expect, it, vi } from 'vitest';
import { AppProvider } from '../AppProvider/AppProvider.tsx';
import { Combobox } from '../Combobox/Combobox.tsx';
import { Fieldset } from '../Fieldset/Fieldset.tsx';
import { FileUpload } from '../FileUpload/FileUpload.tsx';
import { NumberInput } from '../NumberInput/NumberInput.tsx';
import { PasswordField } from '../PasswordField/PasswordField.tsx';
import { SearchField } from '../SearchField/SearchField.tsx';
import { Select } from '../Select/Select.tsx';
import { Textarea } from '../Textarea/Textarea.tsx';
import { TextField } from './TextField.tsx';

const options = [{ value: 'a', label: 'Ankara' }, { value: 'b', label: 'Izmir' }];
const cases: [string, ReactElement][] = [
  ['TextField', <TextField label="Alan" defaultValue="x" maxLength={5} />],
  ['Textarea', <Textarea label="Alan" defaultValue={'x\ny\nz\nk'} maxLength={50} />],
  ['SearchField', <SearchField label="Alan" defaultValue="x" resultCount={0} />],
  ['NumberInput', <NumberInput label="Alan" defaultValue={3} unit="words" />],
  ['PasswordField', <PasswordField label="Alan" purpose="new" />],
  ['Fieldset', <Fieldset legend="Alan" disabled><TextField label="First" /></Fieldset>],
  ['FileUpload', <FileUpload label="Alan" multiple files={[{ id: 'a', name: 'a.csv', bytes: 9, state: 'loading', progress: 0.5 }]} onPick={() => {}} onRemove={() => {}} />],
  ['Select', <Select label="Alan" options={options} defaultValue="a" />],
  ['Combobox', <Combobox label="Alan" options={options} defaultValue="a" />],
];

it.each(cases)('%s sunucuda çizilir, tarayıcıda uyarısız canlanır', async (_name, node) => {
  const error = vi.spyOn(console, 'error');
  const recovered = vi.fn();
  const host = document.createElement('div');
  document.body.append(host);
  const tree = <AppProvider theme="light" audience="adult">{node}</AppProvider>;
  host.innerHTML = renderToString(tree);
  expect(host.textContent).toContain('Alan');
  let root: Root | undefined;
  await act(async () => {
    root = hydrateRoot(host, tree, { onRecoverableError: recovered });
  });
  await new Promise((done) => setTimeout(done, 150));
  expect(recovered.mock.calls.map(([problem]) => String(problem))).toEqual([]);
  expect(error.mock.calls.map((call) => String(call[0]).slice(0, 200))).toEqual([]);
  root?.unmount();
  host.remove();
  error.mockRestore();
});
