import { expect, it } from 'vitest';
import { render as mount } from 'vitest-browser-react';
import { AppProvider } from './AppProvider.tsx';

it('kökte dil her zaman yazılır; içteki sağlayıcı yalnızca dil değişince yazar', async () => {
  const { container, rerender } = await mount(<AppProvider>page</AppProvider>);
  const root = () => container.firstElementChild!;
  expect(root().getAttribute('lang')).toBe('en-US');
  await rerender(<AppProvider locale="tr">page</AppProvider>);
  expect(root().getAttribute('lang')).toBe('tr-TR');
  await rerender(
    <AppProvider locale="tr">
      <AppProvider theme="dark">
        <AppProvider locale="en">word</AppProvider>
      </AppProvider>
    </AppProvider>,
  );
  const inner = root().firstElementChild!;
  // Türkçe sayfanın içindeki tema sağlayıcısı dili İngilizceye çevirmez.
  expect(inner.getAttribute('lang')).toBeNull();
  expect(inner.firstElementChild!.getAttribute('lang')).toBe('en-US');
});
