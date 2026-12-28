import { createContext, type RefObject } from 'react';
import type { HostInstance } from 'react-native';

/** Formun üstündeki listenin başlığı. Gönderince ekran ve okuyucunun imleci ona gider; kabın kendisi okunmaz. */
export const SummaryTitleContext = createContext<RefObject<HostInstance | null> | undefined>(undefined);
