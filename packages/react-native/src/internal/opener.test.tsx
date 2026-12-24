import type { HostInstance } from 'react-native';
import { latestPress, rememberPress, stillThere } from './opener.ts';

const host = (isConnected: boolean) => ({ isConnected }) as HostInstance;

describe('Katmanı açan basış', () => {
  it('az önceki basıştır; ağdan yanıt bekleyip açılan pencere sayılmaz', () => {
    jest.useFakeTimers();
    const button = host(true);
    rememberPress(button, []);
    expect(latestPress()).toEqual([button]);
    jest.advanceTimersByTime(600);
    expect(latestPress()).toEqual([]);
    jest.useRealTimers();
  });

  it('basılan öğe kapanan menüdeyse odak menünün butonuna döner', () => {
    const [row, more] = [host(false), host(true)];
    expect(stillThere([row, more])).toBe(more);
    expect(stillThere([row])).toBeNull();
    expect(stillThere([])).toBeNull();
  });
});
