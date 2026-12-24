import { expect, it } from 'vitest';
import { render as mount } from 'vitest-browser-react';
import { TofyProvider } from './TofyProvider.tsx';

it('kökte dil her zaman yazılır; içteki sağlayıcı yalnızca dil değişince yazar', async () => {
  const { container, rerender } = await mount(<TofyProvider>page</TofyProvider>);
  const root = () => container.firstElementChild!;
  expect(root().getAttribute('lang')).toBe('en-US');
  await rerender(<TofyProvider locale="tr">page</TofyProvider>);
  expect(root().getAttribute('lang')).toBe('tr-TR');
  await rerender(
    <TofyProvider locale="tr">
      <TofyProvider theme="dark">
        <TofyProvider locale="en">word</TofyProvider>
      </TofyProvider>
    </TofyProvider>,
  );
  const inner = root().firstElementChild!;
  // Türkçe sayfanın içindeki tema sağlayıcısı dili İngilizceye çevirmez.
  expect(inner.getAttribute('lang')).toBeNull();
  expect(inner.firstElementChild!.getAttribute('lang')).toBe('en-US');
});
