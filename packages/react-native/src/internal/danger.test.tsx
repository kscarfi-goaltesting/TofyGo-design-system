import type { ReactElement } from 'react';
import { resetWarnings } from '@ds/core';
import { TrashIcon } from '@ds/icons';
import { render } from '../../test/render.tsx';
import * as T from '../index.ts';

/** Kırmızının durabildiği her yer. Web'deki listenin eşi. */
const places: Record<string, ReactElement> = {
  Button: <T.Button variant="danger" icon={TrashIcon}>Delete the class</T.Button>,
  IconButton: <T.IconButton variant="danger" icon={TrashIcon} label="Delete the class" />,
  Link: <T.Link tone="danger" icon={TrashIcon} onPress={() => {}}>Delete the class</T.Link>,
  Alert: <T.Alert tone="danger" title="The report was not saved" />,
  Banner: <T.Banner tone="danger" title="The payment did not go through" />,
  Badge: <T.Badge tone="danger" icon={TrashIcon}>Closed</T.Badge>,
  Icon: <T.Icon tone="danger" icon={TrashIcon} />,
  ProgressBar: <T.ProgressBar label="Class list" value={4} max={10} status="danger" message="The upload stopped. Try again." />,
  FieldMessage: <T.FieldMessage status="danger">Pick one badge.</T.FieldMessage>,
  ErrorSummary: <T.ErrorSummary errors={[{ name: 'name', label: 'Class name', message: 'Write a name.' }]} />,
  TextField: <T.TextField label="Email" status="danger" message="Add the part after @." />,
  Textarea: <T.Textarea label="Note" status="danger" message="Write one sentence." />,
  Select: <T.Select label="City" options={[{ value: 'a', label: 'Izmir' }]} status="danger" message="Pick a city." />,
  Checkbox: <T.Checkbox label="I agree" status="danger" message="Tick this to go on." />,
  RadioGroup: <T.RadioGroup label="Level" options={[{ value: 'a', label: 'One' }, { value: 'b', label: 'Two' }]} status="danger" message="Pick one." />,
};

describe('kırmızı yalnızca yetişkinindir', () => {
  const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
  beforeEach(() => {
    resetWarnings();
    warn.mockClear();
  });
  afterAll(() => warn.mockRestore());
  const said = () => warn.mock.calls.flat().join('\n');

  it.each(Object.keys(places))('%s: çocuk ekranında geliştiriciyi uyarır, yetişkin ekranında susar', async (name) => {
    const screen = await render(places[name]!, { audience: 'adult' });
    expect(said()).toBe('');
    await screen.unmount();
    await render(places[name]!, { audience: 'child' });
    expect(said()).toMatch(/Çocuk ekranında kırmızı durmaz|yetişkin içindir/);
  });

  it('yetişkinin formunda "not-yet" yazılınca doğru rolü söyler; çocuğun cevabında susar', async () => {
    const field = <T.TextField label="Word" status="not-yet" message="Not yet. Listen once more." />;
    const screen = await render(field, { audience: 'child' });
    expect(said()).toBe('');
    await screen.unmount();
    await render(field, { audience: 'adult' });
    expect(said()).toContain('status="danger"');
  });

  it.each([
    ['Button', <T.Button key="b" variant="danger">Delete the class</T.Button>, 'icon={TrashIcon}'],
    ['Link', <T.Link key="l" tone="danger" onPress={() => {}}>Delete the class</T.Link>, 'icon={TrashIcon}'],
    ['Badge', <T.Badge key="r" tone="danger">Closed</T.Badge>, 'icon={TrashIcon}'],
    ['TextField', <T.TextField key="t" label="Email" status="danger" />, '`message` ile ne yapılacağını yaz'],
  ])('kırmızı tek başına bir şey söylemez: ikonsuz %s ya da cümlesiz alan uyarır', async (_name, ui, advice) => {
    await render(ui, { audience: 'adult' });
    expect(said()).toContain(advice);
  });
});
