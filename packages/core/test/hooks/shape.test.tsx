import type { ReactNode } from 'react';
import { brand } from '@ds/brand';
import { describe, expect, it } from 'vitest';
import { renderHook } from 'vitest-browser-react';
import { GroupShapeContext, pillOf, useShape, type ControlShape } from '../../src/index.ts';

const inGroup = (shape: ControlShape) => ({ wrapper: ({ children }: { children: ReactNode }) => <GroupShapeContext value={shape}>{children}</GroupShapeContext> });

describe('kontrolün biçimi', () => {
  it('kimse bir şey söylemediyse markanın seçtiğidir', async () => {
    const { result } = await renderHook(() => useShape());
    expect(result.current).toBe(brand.shape);
  });

  it('prop markanın, grup ikisinin de önüne geçer: bir grupta iki biçim karışmaz', async () => {
    const other: ControlShape = brand.shape === 'pill' ? 'rounded' : 'pill';
    expect((await renderHook(() => useShape(other))).result.current).toBe(other);
    expect((await renderHook(() => useShape(other), inGroup(brand.shape))).result.current).toBe(brand.shape);
    expect((await renderHook(() => useShape(), inGroup(other))).result.current).toBe(other);
  });

  it('köşe tek satırın yarısı, iki yana eklenen pay boyun oranıdır', () => {
    expect(pillOf(48, 0.125)).toEqual({ radius: 24, room: 6 });
    expect(pillOf(56, 0.125)).toEqual({ radius: 28, room: 7 });
  });
});
