/** Beklenecek bir iş mi? */
export const isPromise = <T>(value: T | Promise<T>): value is Promise<T> => typeof (value as Promise<T> | undefined)?.then === 'function';

/** Ekranda anlatılan hata yutulmaz: geliştirici ve hata izleyicisi onu konsolda görür. */
export const reportCaught = (error: unknown): void => console.error(error);
