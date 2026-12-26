import { useId } from 'react';
import { Button, Heading, Text } from '@ds/ui';
import bench from '@cizim/word/bench.svg';

export interface RestStateProps {
  /** Ne olduğu, tek cümle. */
  title: string;
  /** Neyin yerinde durduğu, tek cümle. */
  description: string;
  /** Denerken buton bekler, ekranda başka hiçbir şey oynamaz. */
  retrying: boolean;
  onRetry: () => void;
}

/**
 * İnternet varken açılmayan sayfa. Yerleşim `OfflineState`in kendi yerleşimidir (`ds-state-screen` sınıfları):
 * çizim ve cümle ortada, tek buton altta. Tofy yoktur, yerinde mola bankı durur.
 */
export function RestState({ title, description, retrying, onRetry }: RestStateProps) {
  const name = useId();
  return (
    <section className="ds-state-screen__body on-bank" aria-labelledby={name}>
      <div className="ds-state-screen__art">
        <img className="on-bank__cizim" src={bench} alt="" />
      </div>
      <div className="ds-state-screen__side">
        <div className="ds-state-screen__main">
          <div className="ds-state-screen__text">
            <Heading level={1} size="title" align="center" id={name}>
              {title}
            </Heading>
            <Text align="center">{description}</Text>
          </div>
        </div>
        <div className="ds-state-screen__action">
          <Button fullWidth loading={retrying} loadingLabel="Looking…" onPress={onRetry}>
            Try again
          </Button>
        </div>
      </div>
    </section>
  );
}
