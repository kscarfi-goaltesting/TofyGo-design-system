import type { ReactNode } from 'react';
import type { CommonProps } from './shared.ts';

/** Dolu kart, işi bitince tek satıra katlanır. Satırdaki "Change" onu geri açar. */
export interface FoldCardProps extends CommonProps {
  /** Kartın işinin adı: "Class 4B". Ekranda yazmaz; ekran okuyucu kartı ve "Change" butonunu bununla söyler. */
  label: string;
  /** Katlı satırda yazanlar: `['First words', 'Autumn term']`. İlki kalındır. En çok üç kısa söz. */
  summary: readonly string[];
  /** Kartın içi, çoğunlukla bir `Form`. Katlanınca saklanır, yazılanlar yerinde kalır. */
  children: ReactNode;
  /** Açık mı? İş bitince ekran `false` verir, kart katlanır. */
  open: boolean;
  /** "Change"e basılınca `true` ile çalışır. */
  onOpenChange: (open: boolean) => void;
  /** Kartın altında duran: katlıyken sıradaki iş, açıkken bu işin kalanı. Kartın kenarıyla birlikte kayar. */
  below?: ReactNode;
}
