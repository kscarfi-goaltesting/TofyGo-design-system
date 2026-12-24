import { createContext } from 'react';

/** Dokunuş hareketi yarıda kestiyse `true`: içindeki işaret ve renk geçiş oynamadan son hâlindedir. */
export const SettledContext = createContext(false);
