import { StrictMode, type ReactNode } from 'react';
import { describe, expect, it } from 'vitest';
import { render } from '../../test/render.tsx';
import { arriving, dissolving, leaving, moving } from './moving.ts';

const items = moving('[data-item]');
const still = () => expect.poll(() => document.getAnimations().length, { timeout: 3000 }).toBe(0);
const wait = (time: number) => new Promise((done) => setTimeout(done, time));
/** Öğelerin ekranda göründüğü üst kenarlar. */
const tops = (container: Element, selector = '[data-item]:not([inert])') => Object.fromEntries([...container.querySelectorAll(selector)].map((item) => [item.textContent, item.getBoundingClientRect().top]));
/** Yazılı öğe açılıp kapanırken altındaki onun üstünden geçiyor mu? Hareket bitene kadar her kareye bakılır, kaç kare olduğu döner. */
async function staysClear(container: Element, note: string, under: string) {
  const find = (text: string) => [...container.querySelectorAll('[data-item]')].find((item) => item.textContent === text);
  let frames = 0;
  for (; document.getAnimations().length > 0; frames += 1) {
    const [over, next] = [find(note), find(under)!];
    if (over) {
      const hidden = Number(/^inset\(\S+ \S+ ([\d.]+)px/.exec(getComputedStyle(over).clipPath)?.[1] ?? 0);
      expect(over.getBoundingClientRect().bottom - hidden).toBeLessThanOrEqual(next.getBoundingClientRect().top + 1);
    }
    await new Promise(requestAnimationFrame);
  }
  return frames;
}
/** Bir oyunun kareleri yer değiştiriyor mu? */
const travels = (animation: Animation) => (animation.effect as KeyframeEffect).getKeyframes().some((frame) => 'transform' in frame) && Number(animation.effect!.getTiming().duration) > 0;

const List = ({ of }: { of: string[] }) => (
  <ul ref={items} style={{ position: 'relative', display: 'grid', gap: 8, margin: 0, padding: 0 }}>
    {of.map((name) => (
      <li key={name} data-item="" style={{ display: 'block', height: 40 }}>
        {name}
      </li>
    ))}
  </ul>
);

describe('moving', () => {
  it('kapla birlikte gelen öğe durur, sonradan gelen belirip yerine oturur', async () => {
    const { container, update } = await render(<List of={['cat', 'dog']} />);
    expect(document.getAnimations()).toEqual([]);
    await update(<List of={['cat', 'dog', 'bee']} />);
    const bee = container.querySelectorAll('[data-item]')[2]!;
    await expect.poll(() => bee.getAnimations().length).toBe(2);
    expect(container.querySelector('[data-item]')!.getAnimations()).toEqual([]);
    await still();
    expect(getComputedStyle(bee).opacity).toBe('1');
    expect(getComputedStyle(bee).transform).toBe('none');
  });

  it('çıkan öğe yerini hemen boşaltır, kalan zıplamadan kayar, görüntü sonunda kalkar', async () => {
    const { container, update } = await render(<List of={['cat', 'dog', 'bee']} />);
    const before = tops(container);
    await update(<List of={['cat', 'bee']} />);
    expect(Math.abs(tops(container).bee! - before.bee!)).toBeLessThan(12);
    const ghost = container.querySelector('[inert]')!;
    expect(ghost).toHaveTextContent('dog');
    expect(ghost).toHaveAttribute('aria-hidden', 'true');
    expect(Math.abs(ghost.getBoundingClientRect().top - before.dog!)).toBeLessThan(12);
    expect(await staysClear(container, 'dog', 'bee')).toBeGreaterThan(3);
    expect(container.querySelector('[inert]')).toBeNull();
    expect(tops(container)).toEqual({ cat: before.cat, bee: before.dog });
  });

  it('sıra değişince kimse kimsenin üstünden geçmez: yeri değişen yeni yerinde belirir, görüntü kalmaz', async () => {
    const { container, update } = await render(<List of={['cat', 'dog', 'bee']} />);
    const before = tops(container);
    await update(<List of={['bee', 'dog', 'cat']} />);
    expect(tops(container)).toEqual({ bee: before.cat, dog: before.dog, cat: before.bee });
    expect(document.getAnimations().filter(travels)).toEqual([]);
    const [bee, dog, cat] = [...container.querySelectorAll('[data-item]')].map((item) => item.getAnimations().length);
    expect([bee, dog, cat]).toEqual([1, 0, 1]);
    expect(container.querySelector('[inert]')).toBeNull();
    await still();
    expect(tops(container)).toEqual({ bee: before.cat, dog: before.dog, cat: before.bee });
  });

  // Yük altında bir kare uzarsa öğe o arada daha çok yol alır: yeniden denenir.
  it('yarıda kesilen kayma bulunduğu yerden döner', { retry: 2 }, async () => {
    const { container, update } = await render(<List of={['cat', 'dog', 'bee']} />);
    const before = tops(container);
    await update(<List of={['dog', 'bee']} />);
    await wait(120);
    const midway = tops(container);
    await update(<List of={['cat', 'dog', 'bee']} />);
    // Bir karelik yol dışında öğe olduğu yerdedir: ne eski ne yeni yerine atlar.
    expect(Math.abs(tops(container).bee! - midway.bee!)).toBeLessThan(20);
    await still();
    expect(tops(container)).toEqual(before);
  });

  it('`wraps`: satırı değişen etiket öbürlerinin üstünden geçmez, aynı satırdaki kayar', async () => {
    const tags = moving('[data-item]', { wraps: true });
    const Tags = ({ of }: { of: string[] }) => (
      <div ref={tags} style={{ position: 'relative', display: 'flex', flexWrap: 'wrap', width: 200 }}>
        {of.map((name) => (
          <span key={name} data-item="" style={{ width: 100, height: 40 }}>
            {name}
          </span>
        ))}
      </div>
    );
    const { container, update } = await render(<Tags of={['cat', 'dog', 'bee']} />);
    await update(<Tags of={['dog', 'bee']} />);
    const [dog, bee] = [...container.querySelectorAll('[data-item]:not([inert])')].map((item) => item.getAnimations().map(travels));
    expect(dog).toEqual([true]);
    expect(bee).toEqual([false]);
    await still();
  });

  it('`opens`: kabın boyu da kayarak açılır ve kapanır, ardından gelen zıplamaz; yarıda kesilen bulunduğu boydan sürer', async () => {
    const open = moving('[data-item]', { opens: true });
    const Room = ({ of }: { of: string[] }) => (
      <>
        <div ref={open} style={{ position: 'relative' }}>
          {of.map((name) => (
            <p key={name} data-item="" style={{ height: 80, margin: 0 }}>
              {name}
            </p>
          ))}
        </div>
        <button type="button">Save</button>
      </>
    );
    const { container, update } = await render(<Room of={[]} />);
    const button = container.querySelector('button')!;
    const top = () => button.getBoundingClientRect().top;
    const seen: number[] = [];
    let watching = true;
    const watch = () => {
      seen.push(top());
      if (watching) requestAnimationFrame(watch);
    };
    const rest = top();
    watch();
    await update(<Room of={['note']} />);
    await wait(120);
    const midway = top();
    expect(midway).toBeGreaterThan(rest);
    expect(midway).toBeLessThan(rest + 80);
    await update(<Room of={[]} />);
    expect(Math.abs(top() - midway)).toBeLessThan(30);
    await still();
    expect(top()).toBe(rest);
    await update(<Room of={['note']} />);
    await still();
    expect(top()).toBe(rest + 80);
    watching = false;
    // Yük altında kare atlanabilir; tek karede bütün yolu almak ise zıplamaktır.
    expect(Math.max(...seen.slice(1).map((at, index) => Math.abs(at - seen[index]!)))).toBeLessThan(79);
  });

  it('yerine yenisi gelen öğenin görüntüsü üst üste binmez', async () => {
    const { container, update } = await render(<List of={['cat', 'dog']} />);
    await update(<List of={['cat', 'bee']} />);
    expect(container.querySelector('[inert]')).toBeNull();
    await still();
    expect(container.textContent).toBe('catbee');
  });

  it('azaltılmış harekette hiçbir şey yol almaz: gelen 150 ms’de belirir, giden hemen kalkar', async () => {
    const { container, update } = await render(<List of={['cat', 'dog']} />, { motion: 'reduce' });
    await update(<List of={['bee', 'cat', 'dog']} />);
    const playing = document.getAnimations();
    expect(playing.filter(travels)).toEqual([]);
    expect(Math.max(...playing.map((animation) => Number(animation.effect!.getComputedTiming().endTime)))).toBe(150);
    await still();
    await update(<List of={['dog']} />);
    await expect.poll(() => container.querySelector('[inert]'), { timeout: 100 }).toBeNull();
    expect(document.getAnimations().filter(travels)).toEqual([]);
  });

  it('kap daralınca kayma olmaz', async () => {
    const { container } = await render(<List of={['cat', 'dog']} />);
    container.querySelector<HTMLElement>('ul')!.style.gap = '40px';
    container.querySelector<HTMLElement>('ul')!.style.width = '200px';
    await wait(60);
    expect(document.getAnimations()).toEqual([]);
  });
});

const Row = ({ part, children }: { part: (item: HTMLElement | null) => void; children: string }) => (
  <p ref={part} data-item="" style={{ height: 40, margin: 0 }}>
    {children}
  </p>
);
const Page = ({ children }: { children: ReactNode }) => <div style={{ position: 'relative', display: 'flex', flexDirection: 'column' }}>{children}</div>;
const Words = ({ children }: { children: string }) => (
  <p data-item="" style={{ height: 40, margin: 0 }}>
    {children}
  </p>
);

describe('leaving, dissolving ve arriving', () => {
  it('tek başına giden bileşen görüntüsünü bırakır, altındaki yukarı kayar', async () => {
    const page = (on: boolean) => (
      <Page>
        {on && <Row part={leaving}>note</Row>}
        <Words>text</Words>
      </Page>
    );
    const { container, update } = await render(page(true));
    const before = tops(container);
    await update(page(false));
    expect(Math.abs(tops(container).text! - before.text!)).toBeLessThan(12);
    expect(container.querySelector('[inert]')).toHaveTextContent('note');
    expect(await staysClear(container, 'note', 'text')).toBeGreaterThan(3);
    expect(container.querySelector('[inert]')).toBeNull();
    expect(tops(container).text).toBe(before.note);
  });

  it('yerine içerik gelince yazılı görüntü kalmaz, yer tutucu ise içeriğin üstünden solar', async () => {
    for (const [part, ghosts] of [[leaving, 0], [dissolving, 1]] as const) {
      const page = (on: boolean) => <Page>{on ? <Row key="a" part={part}>old</Row> : <Words key="b">new</Words>}</Page>;
      const { container, update, unmount } = await render(page(true));
      await update(page(false));
      expect(container.querySelectorAll('[inert]')).toHaveLength(ghosts);
      await still();
      expect(container.textContent).toBe('new');
      expect(getComputedStyle(container.querySelector('[data-item]')!).opacity).toBe('1');
      await unmount();
    }
  });

  it('giden yer tutucunun içindekiler onunla solar, ayrıca kaymaz', async () => {
    const page = (on: boolean) => (
      <Page>
        <Words>head</Words>
        {on ? (
          <div key="wait" ref={dissolving}>
            <Row part={dissolving}>line</Row>
          </div>
        ) : (
          <Words key="here">new</Words>
        )}
      </Page>
    );
    const { container, update } = await render(page(true));
    const line = () => [...container.querySelectorAll<HTMLElement>('[data-item]')].find((item) => item.textContent === 'line')!;
    const before = line().getBoundingClientRect().top;
    await update(page(false));
    expect(line().closest('[inert]')).not.toBeNull();
    expect(Math.abs(line().getBoundingClientRect().top - before)).toBeLessThan(1);
    expect(line().getAnimations().filter(travels)).toEqual([]);
    await still();
    expect(container.textContent).toBe('headnew');
  });

  it('kabı dolduran öğe giderken sayfayı yana uzatmaz', async () => {
    const { container, update } = await render(<List of={['cat', 'dog']} />);
    const list = container.querySelector('ul')!;
    await update(<List of={['cat']} />);
    expect(container.querySelector('[inert]')).not.toBeNull();
    expect(list.scrollWidth).toBe(list.clientWidth);
  });

  it('sonradan gelen bileşene kalanlar kayarak yer açar', async () => {
    const page = (on: boolean) => (
      <Page>
        {on && <Row part={arriving}>note</Row>}
        <Words>text</Words>
      </Page>
    );
    const { container, update } = await render(page(false));
    const before = tops(container);
    await update(page(true));
    expect(Math.abs(tops(container).text! - before.text!)).toBeLessThan(12);
    expect(await staysClear(container, 'note', 'text')).toBeGreaterThan(3);
    expect(tops(container)).toEqual({ note: before.text, text: before.text! + 40 });
  });

  it('kabıyla birlikte giden öğe iz bırakmaz', async () => {
    const page = (on: boolean) => (on ? <Page key="page"><Row part={leaving}>note</Row></Page> : <span key="end">end</span>);
    const { container, update } = await render(page(true));
    await update(page(false));
    expect(document.getAnimations()).toEqual([]);
    expect(container.textContent).toBe('end');
  });

  it('StrictMode ikinci kez bağlarken hiçbir şey oynamaz', async () => {
    const { container, update } = await render(
      <StrictMode>
        <Page>
          <Row part={leaving}>note</Row>
          <Words>text</Words>
        </Page>
        <List of={['cat']} />
      </StrictMode>,
    );
    expect(document.getAnimations()).toEqual([]);
    await update(
      <StrictMode>
        <Page>
          <Words>text</Words>
        </Page>
        <List of={['cat']} />
      </StrictMode>,
    );
    await still();
    expect(container.textContent).toBe('textcat');
  });
});
