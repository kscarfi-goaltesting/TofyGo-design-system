import type { SurfaceTone } from '@ds/react';
import type { ReactNode } from 'react';

/**
 * Bir bileşenin belgesi. Yalnızca veridir: aynı dosya Storybook sayfasını, kitabı, llms.txt'yi ve MCP sunucusunu besler.
 * Metin Türkçe, düz ve kısadır (cümle en çok 22 kelime). Ekrandaki örnek cümleler İngilizcedir.
 */
export interface ComponentDoc {
  /** Tek cümle: ne işe yarar. */
  summary: string;
  /** Ne zaman kullanılır. İki ile dört madde. */
  when: string[];
  /** Ne zaman kullanılmaz ve yerine ne kullanılır. `use` bir bileşen adıdır. */
  whenNot: { text: string; use?: string }[];
  /**
   * Numaralı parça çizimi: listedeki her parça çizimde de bulunur. `story` verilmezse ilk hikâye çizilir. `selector` web'deki sınıftır.
   * `args` hikâyenin prop'larını değiştirir. `width`: parça yalnızca dar kapta varsa çizimin genişliği. `frame`: kenarı görünmeyen parça kesik çerçeve alır.
   */
  anatomy: { story?: string; args?: Record<string, unknown>; width?: number; parts: { name: string; selector: string; text: string; frame?: true }[] };
  /**
   * En az üç çift. Örnekleri `X.rules.tsx` içinde aynı `id` ile çizilir. `audience`: çizim o kitlenin ekranıdır; verilmezse sayfada seçili olan.
   * `wide`: fark yalnızca bileşenin geniş hâlinde görünür; iki çizim alt alta, geniş durur. `'end'`: fark satırın sonundadır, dar ekranda sahne oradan başlar. `'fit'`: iki çizim alt alta durur ama dar ekrana da sığar, yana kaymaz (açık takvim).
   */
  rules: { id: string; audience?: 'child' | 'adult'; wide?: true | 'end' | 'fit'; do: string; dont: string; why: string }[];
  /** Dar kap, uzun metin, boş hâl, sonuç hâli gibi durumlarda ne olur. */
  behavior: { topic: string; text: string }[];
  /**
   * Hareketler. Kıpırdamayan bileşende boş dizi. `story` hareketi gösteren hikâyedir. `tokens` token adıdır: `motion.press-in`.
   * Anın kendi hikâyesi varsa sahnede seçilir ve oynar: ilk dolu butonuna okurun yerine basılır.
   */
  motion: { story?: string; moments: { when: string; what: string; tokens: string[]; story?: string }[] };
  /** Metin kuralları. Örneklerden `good` olan ekranda yazılır, `bad` olan yazılmaz. */
  writing: { rules: string[]; examples: { audience: 'child' | 'adult'; good: string; bad: string }[] };
  accessibility: {
    /** Klavyeyle çalışmayan bileşende boş dizi. */
    keyboard: { keys: string; does: string }[];
    /** Ekran okuyucunun söylediği cümle, olduğu gibi. */
    says: string[];
    notes?: string[];
  };
  /** Yakın bileşenler. */
  related: string[];
  /** Eski seçenekler, prop adıyla: `{ marks: { emblem: 'count' } }`. Kod çalışmaya devam eder. Canlı örnekte seçilmez, prop tablosunda yerine ne yazılacağı durur. */
  retired?: Record<string, Record<string, string>>;
}

/** Bir örnek ekranın belgesi. Bileşen listesi ve kod, ekranın dosyasından okunur. */
export interface ScreenDoc {
  /** Tek cümle: ekran ne işe yarar. */
  summary: string;
  tone: SurfaceTone;
  /** Sayfa açılınca seçili cihaz. */
  device: 'phone' | 'tablet' | 'desktop';
  /** Yan yana duran hâller. Verilmezse ilk hikâye gösterilir. `story` dışa aktarım adıdır. */
  views?: { story: string; label: string }[];
  /** Ekranda sırayla denenecekler. */
  tryIt: string[];
  /** Neden böyle: her kararın kısa gerekçesi. */
  why: { topic: string; text: string }[];
}

/** Doğru ve yanlış örneklerin çizimi. Anahtar, belgedeki kuralın `id` değeridir. */
export type RuleExamples = Record<string, { do: ReactNode; dont: ReactNode }>;
