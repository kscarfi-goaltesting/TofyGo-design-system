/** Aynı olayı dinleyen işlevleri sırayla çağırır. */
export const chain =
  <Args extends unknown[]>(...handlers: (((...args: Args) => void) | undefined)[]) =>
  (...args: Args): void => {
    for (const handler of handlers) handler?.(...args);
  };
