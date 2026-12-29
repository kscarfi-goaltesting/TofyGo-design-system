import { BookIcon } from '@ds/icons';
import { Button } from 'storybook/internal/components';
import { useStorybookState } from 'storybook/manager-api';
import { site } from '../../../docs/yayin.json';
import { bookPath, bookRoot } from '../src/doc/urls.ts';

/** Geliştirirken kitap yanda değildir, yayındaki açılır. Storybook bu değeri çerçevenin sayfasına yazar. */
const root = (window as unknown as { CONFIG_TYPE?: string }).CONFIG_TYPE === 'DEVELOPMENT' ? `${site}/` : bookRoot(location.pathname);

/** Araç çubuğundaki "Kitap": açık sayfanın kitaptaki eşi. Kitabın üst çubuğundaki "Atölye" bunun karşılığıdır; ikisi de `bookPath` kuralını okur. */
export function BookLink() {
  const { storyId } = useStorybookState();
  const page = storyId ? bookPath(`${storyId.split('--')[0]}--belge`) : null;
  return (
    <Button asChild size="small" padding="small" variant="ghost" ariaLabel={false}>
      <a href={root + (page ?? '')}>
        <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
          {BookIcon.paths.map(({ d, evenOdd }) => (
            <path key={d} d={d} fillRule={evenOdd ? 'evenodd' : undefined} />
          ))}
        </svg>
        Kitap
      </a>
    </Button>
  );
}
