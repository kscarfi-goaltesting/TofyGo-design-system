import type { ReactNode } from 'react';
import { Badge, Button, Card, Text } from '@ds/ui';

export interface PrintSheet {
  id: string;
  title: string;
  /** "4 pages" gibi. */
  note: string;
  pages: number;
  /** Sayfanın gerçek ilk yüzü, küçültülmüş. */
  paper: ReactNode;
}

/** Her sayfa kendi kâğıdıyla durur. Ana buton yalnızca ilk karttadır: sınıfın kendi kelimeleri. */
export function PrintCards({ sheets, sent, onPrint }: { sheets: PrintSheet[]; sent: Record<string, number>; onPrint: (sheet: PrintSheet) => void }) {
  return (
    <div className="on-yazdir">
      <ul className="on-yazdir__cards" role="list" aria-label="To print">
        {sheets.map((sheet, index) => {
          const { id, title, note, pages, paper } = sheet;
          const times = sent[id] ?? 0;
          return (
            <li key={id}>
              <Card size="lg" className="on-yazdir__card">
                <div className="on-yazdir__desk">
                  <div className="on-yazdir__pile" data-more={pages > 1 || undefined}>
                    {paper}
                  </div>
                </div>
                <div className="on-yazdir__about">
                  <Text strong>{title}</Text>
                  {/* Sonuç basılan kartta kalır. Yerin yüksekliği aynıdır, buton oynamaz. */}
                  <div className="on-yazdir__note">
                    {times > 0 ? (
                      // Yeniden basınca etiket yeniden belirir ve sayıyı söyler: ikinci basış da karşılık bulur.
                      <Badge key={times} tone="correct" size="sm">
                        {times === 1 ? 'Sent to the printer' : `Sent ${times} times`}
                      </Badge>
                    ) : (
                      <Text size="helper" tone="soft">
                        {note}
                      </Text>
                    )}
                  </div>
                  <Button size="md" fullWidth variant={index === 0 && times === 0 ? 'primary' : 'secondary'} accessibilityLabel={times > 0 ? `Print again: ${title}` : `Print ${title}`} onPress={() => onPrint(sheet)}>
                    {times > 0 ? 'Print again' : 'Print'}
                  </Button>
                </div>
              </Card>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
