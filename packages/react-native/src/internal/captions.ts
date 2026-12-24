import { useEffect, useState } from 'react';

/** Altyazının bir satırı ve ekranda durduğu saniyeler. */
export interface Cue {
  from: number;
  to: number;
  text: string;
}

const seconds = (stamp: string) => stamp.split(':').reduce((sum, part) => sum * 60 + Number(part), 0);
const signs: Record<string, string> = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&nbsp;': '\u00a0' };

/** WebVTT dosyasını okur. Yerleşim ve renk bilgisi atılır: altyazı hep kendi şeridinde, kendi yazısıyla durur. */
export function parseCaptions(file: string): Cue[] {
  return file
    .replace(/\r\n?/g, '\n')
    .split(/\n{2,}/)
    .flatMap((block) => {
      const lines = block.split('\n');
      const at = lines.findIndex((line) => line.includes('-->'));
      const [, from, to] = lines[at]?.match(/([\d:.]+)\s+-->\s+([\d:.]+)/) ?? [];
      if (!from || !to) return [];
      const text = lines
        .slice(at + 1)
        .join('\n')
        .replace(/<[^>]*>/g, '')
        .replace(/&(amp|lt|gt|nbsp);/g, (sign) => signs[sign] ?? sign)
        .trim();
      return text ? [{ from: seconds(from), to: seconds(to), text }] : [];
    });
}

/** Seçili altyazının o anki satırı. Dosya gelmezse video altyazısız sürer. */
export function useCaption(source: string | undefined, position: number): string {
  const [file, setFile] = useState<{ source: string; cues: Cue[] } | null>(null);
  useEffect(() => {
    if (source === undefined) return;
    let current = true;
    fetch(source)
      .then((answer) => (answer.ok ? answer.text() : ''))
      .then((text) => current && setFile({ source, cues: parseCaptions(text) }))
      .catch(() => {});
    return () => {
      current = false;
    };
  }, [source]);
  if (source === undefined || file?.source !== source) return '';
  return file.cues
    .filter(({ from, to }) => position >= from && position < to)
    .map(({ text }) => text)
    .join('\n');
}
