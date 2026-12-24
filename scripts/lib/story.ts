import type { Page } from 'playwright';

interface Channel { on(event: string, listener: (payload: unknown) => void): void; off(event: string, listener: (payload: unknown) => void): void; emit(event: string, payload: unknown): void }
export interface Shown { id: string; globals: Record<string, string>; args?: Record<string, unknown> }

/**
 * Açık bir Storybook sayfasında hikâyeyi sayfayı yeniden yüklemeden değiştirir: yüzlerce hikâye dakikalar değil saniyeler sürer.
 * `args` verilirse hikâye o değerlerle baştan kurulur; önceki hikâyeden değer kalmaz. Çizilemezse nedeni döner.
 */
const change = (page: Page, shown: Shown): Promise<string | null> =>
  page.evaluate(async ({ id, globals, args }) => {
    const channel = (window as unknown as { __STORYBOOK_ADDONS_CHANNEL__: Channel }).__STORYBOOK_ADDONS_CHANNEL__;
    const rendered = (start: () => void) =>
      new Promise<string | null>((resolve) => {
        const listeners = ['storyRendered', 'storyErrored', 'storyThrewException', 'storyMissing', 'playFunctionThrewException'].map((event) => {
          const listener = (payload: unknown) => {
            if (event === 'storyRendered' && (typeof payload === 'string' ? payload : (payload as { storyId?: string })?.storyId) !== id) return;
            listeners.forEach(([name, fn]) => channel.off(name, fn));
            const error = payload as { message?: string; description?: string } | undefined;
            resolve(event === 'storyRendered' ? null : `${event}: ${error?.message ?? error?.description ?? ''}`);
          };
          channel.on(event, listener);
          return [event, listener] as const;
        });
        start();
        setTimeout(() => resolve('10 saniyede çizilmedi'), 10_000);
      });
    document.documentElement.style.fontSize = '';
    window.scrollTo(0, 0);
    const failed = await rendered(() => {
      channel.emit('updateGlobals', { globals });
      channel.emit('setCurrentStory', { storyId: id, viewMode: 'story' });
    });
    if (failed || !args) return failed;
    channel.emit('resetStoryArgs', { storyId: id });
    channel.emit('updateStoryArgs', { storyId: id, updatedArgs: args });
    return rendered(() => channel.emit('forceRemount', { storyId: id }));
  }, shown);

/** Yük altında bir parça geç inerse önizleme kendini bir kez yeniler. O zaman hikâye yeniden istenir. */
export const showStory = async (page: Page, shown: Shown): Promise<string | null> =>
  change(page, shown).catch(async (error: Error) => {
    if (!error.message.includes('context was destroyed')) throw error;
    await page.waitForFunction(() => '__STORYBOOK_ADDONS_CHANNEL__' in window);
    await page.waitForLoadState('networkidle');
    return change(page, shown);
  });
