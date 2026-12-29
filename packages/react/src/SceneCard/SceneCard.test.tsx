import { neighbourNames, neighbours, sceneAspectRatio, type CityName, type NeighbourName } from '@ds/art';
import { hasScene, type AudioAdapterEvent, type CreateAudio } from '@ds/core';
import { getTokens } from '@ds/tokens/native';
import { describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import { rgbOf } from '../../test/color.ts';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { useAudio } from '../internal/use-audio.ts';
import { Surface } from '../Surface/Surface.tsx';
import { SceneCard } from './SceneCard.tsx';

/** Basınca hemen çalan, gerçek bir çalıcı gibi durabilen ses. */
function fakeAudio(answer: AudioAdapterEvent = { type: 'playing' }) {
  let emit: (event: AudioAdapterEvent) => void = () => {};
  const play = vi.fn(() => emit(answer));
  const createAudio: CreateAudio = (_source, send) => {
    emit = send;
    return { play, pause: () => {}, seek: () => {}, setRate: () => {}, dispose: () => {} };
  };
  return { createAudio, play, say: (event: AudioAdapterEvent) => emit(event) };
}
const tokens = getTokens();
const button = tokens.audioButton.size.lg;
/** Sahnesi çizilmemiş markada kart yalnızca dinle butonudur: resmi ölçen denemeler orada koşmaz. */
const drawn = hasScene('cairo');
const speaker: NeighbourName | undefined = drawn ? neighbourNames[0] : undefined;
const noop = () => {};
const box = (container: Element, part: string) => container.querySelector(`.ds-scene-card__${part}`)!.getBoundingClientRect();
const growth = (container: Element) => new DOMMatrix(getComputedStyle(container.querySelector('.ds-scene-card__person')!).transform).a;

describe('SceneCard', () => {
  it.skipIf(!drawn)('okuyucu yeri tek cümlede söyler, sonra dinle butonu gelir', async () => {
    const { container, getByRole } = await render(<SceneCard city="cairo" onListen={noop} />);
    const [place, listen] = [getByRole('img', { name: 'Cairo', exact: true }).element(), getByRole('button', { name: 'Listen to the talk' }).element()];
    expect(place.compareDocumentPosition(listen) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    await expectNoAxeProblems(container);
    const turkish = await render(<SceneCard city="cairo" onListen={noop} />, { locale: 'tr' });
    await expect.element(turkish.getByRole('img', { name: 'Kahire' })).toBeVisible();
    await expect.element(turkish.getByRole('button', { name: 'Konuşmayı dinle' })).toBeVisible();
  });

  it.skipIf(!speaker)('konuşan varsa cümle kimin nerede olduğunu söyler; uygulama kendi cümlesini de verebilir', async () => {
    const { getByRole, update } = await render(<SceneCard city="cairo" speaker={speaker} />);
    await expect.element(getByRole('img', { name: `Cairo: ${neighbours[speaker!].alt}` })).toBeVisible();
    await update(<SceneCard city="cairo" speaker={speaker} alt="Cairo: Someone waits for a bus." />);
    await expect.element(getByRole('img', { name: 'Cairo: Someone waits for a bus.' })).toBeVisible();
  });

  it.skipIf(!drawn)('çizim gelmeden yeri ayrılır: gelince kartın boyu değişmez', async () => {
    const { container } = await render(<SceneCard city="cairo" speaker={speaker} onListen={noop} />);
    const before = container.querySelector('.ds-scene-card')!.getBoundingClientRect().height;
    await expect.poll(() => container.querySelectorAll('.ds-art[data-ready] svg').length).toBe(speaker ? 2 : 1);
    const { width, height } = box(container, 'picture');
    expect(container.querySelector('.ds-scene-card')!.getBoundingClientRect().height).toBe(before);
    expect(width / height).toBeCloseTo(sceneAspectRatio, 1);
  });

  it.skipIf(!drawn)('alçak kart daha kısadır, sahnenin üstü ve altı eşit kırpılır', async () => {
    const { container } = await render(<SceneCard city="cairo" size="md" />);
    await expect.poll(() => container.querySelector('.ds-scene-card__place svg')).not.toBeNull();
    const picture = box(container, 'picture');
    const svg = container.querySelector<SVGSVGElement>('.ds-scene-card__place svg')!;
    const { d: scale, f: from } = svg.getScreenCTM()!;
    const { y, height } = svg.viewBox.baseVal;
    const [top, bottom] = [from + y * scale, from + (y + height) * scale];
    expect(picture.width / picture.height).toBeCloseTo(tokens.sceneCard.ratio.md, 1);
    expect(bottom - top).toBeGreaterThan(picture.height + 1);
    expect(picture.top - top).toBeCloseTo(bottom - picture.bottom, 0);
  });

  it.skipIf(!drawn)('kalan yeri dolduran kart uzadıkça büyür, en az buton kadardır; oyuğa yer kalmayınca resim butonun yanına geçer', async () => {
    const halo = tokens.audioButton.halo.lg;
    for (const [room, tall, beside] of [[600, 342 / tokens.sceneCard.ratio.fill, false], [230, 230, false], [150, 150, false], [40, button, true]] as const) {
      const { container, getByRole, unmount } = await render(
        <div style={{ display: 'flex', flexDirection: 'column', inlineSize: 342, blockSize: room }}>
          <SceneCard city="cairo" size="fill" onListen={noop} />
        </div>,
      );
      const [picture, place, listen] = [box(container, 'picture'), box(container, 'place'), getByRole('button').element().getBoundingClientRect()];
      expect(picture.height, String(room)).toBeCloseTo(tall, 0);
      expect(listen.bottom).toBeCloseTo(picture.bottom, 0);
      expect(place.left - picture.left).toBeCloseTo(beside ? button + halo : 0, 0);
      expect(getComputedStyle(container.querySelector('.ds-scene-card__notch')!).display === 'none').toBe(beside);
      await unmount();
    }
  });

  it.skipIf(!speaker)('konuşan sağda durur, sesi hemen solundadır', async () => {
    const { container } = await render(<SceneCard city="cairo" speaker={speaker} />);
    const [picture, person, voice] = [box(container, 'picture'), box(container, 'person'), box(container, 'voice')];
    expect(picture.right - person.right).toBeCloseTo(picture.width * tokens.sceneCard.speaker.inset, 0);
    expect(person.height).toBeCloseTo(picture.height * tokens.sceneCard.speaker.height, 0);
    expect(person.left - voice.right).toBeCloseTo(tokens.space.sm, 0);
  });

  it.skipIf(!drawn)('konuşan yoksa ses onun yerindedir', async () => {
    const { container } = await render(<SceneCard city="cairo" />);
    const [picture, voice] = [box(container, 'picture'), box(container, 'voice')];
    expect(picture.right - voice.right).toBeCloseTo(picture.width * tokens.sceneCard.speaker.inset, 0);
  });

  it.skipIf(!drawn)('dinle butonu kartın alt köşesine oturur, oyuk zeminin rengindedir', async () => {
    const { container, getByRole, update } = await render(<SceneCard city="cairo" onListen={noop} />);
    const [picture, listen] = [box(container, 'picture'), getByRole('button').element().getBoundingClientRect()];
    expect(listen.width).toBe(button);
    expect([listen.left, listen.bottom].map(Math.round)).toEqual([picture.left, picture.bottom].map(Math.round));
    const notch = box(container, 'notch');
    // Bir piksel taşar: kesirli yoğunlukta altından resmin kenarı sızmaz.
    expect([picture.left - notch.left, notch.bottom - picture.bottom].map(Math.round)).toEqual([1, 1]);
    const ground = () => getComputedStyle(container.querySelector('.ds-scene-card__notch')!).backgroundColor;
    expect(ground()).toBe(rgbOf(tokens.tone.page.surface));
    await update(
      <Surface tone="notice">
        <SceneCard city="cairo" onListen={noop} />
      </Surface>,
    );
    expect(ground()).toBe(rgbOf(tokens.tone.notice.surface));
  });

  it.skipIf(!drawn)('sağdan sola yazıda buton, oyuk ve köşeleri aynalanır', async () => {
    const { container, getByRole } = await render(<div dir="rtl"><SceneCard city="cairo" onListen={noop} /></div>);
    const right = Math.round(box(container, 'picture').right);
    expect(Math.round(getByRole('button').element().getBoundingClientRect().right)).toBe(right);
    expect(Math.round(box(container, 'notch').right)).toBe(right + 1);
    expect(new DOMMatrix(getComputedStyle(container.querySelector('.ds-scene-card__corner')!).transform).a).toBe(-1);
  });

  it.skipIf(!drawn)('verilen dosyayı kendisi çalar: komşu büyür, sesi görünür, susunca ikisi de geri döner', async () => {
    const { createAudio, play, say } = fakeAudio();
    const { container, getByRole } = await render(<SceneCard city="cairo" speaker={speaker} audio="talk.mp3" />, { createAudio });
    const voice = () => getComputedStyle(container.querySelector('.ds-scene-card__voice')!).opacity;
    expect(voice()).toBe('0');
    await userEvent.click(getByRole('button', { name: 'Listen to the talk' }));
    expect(play).toHaveBeenCalledOnce();
    await expect.poll(voice).toBe('1');
    expect(container.querySelector('.ds-waveform[data-state="playing"]')).not.toBeNull();
    if (speaker) await expect.poll(() => growth(container)).toBeCloseTo(tokens.scale.lifted, 2);
    say({ type: 'ended' });
    await expect.poll(voice).toBe('0');
    if (speaker) await expect.poll(() => growth(container)).toBe(1);
  });

  it.skipIf(!speaker)('konuşurken büyüyen komşu kartın içinde kalır', async () => {
    for (const name of neighbourNames) {
      for (const size of ['md', 'lg'] as const) {
        const { container, unmount } = await render(<SceneCard city="cairo" speaker={name} size={size} onListen={noop} playing />);
        await expect.poll(() => growth(container)).toBeCloseTo(tokens.scale.lifted, 2);
        const [picture, person] = [box(container, 'picture'), box(container, 'person')];
        expect(person.top, `${name}, ${size}`).toBeGreaterThanOrEqual(picture.top);
        expect(person.right, `${name}, ${size}`).toBeLessThanOrEqual(picture.right);
        await unmount();
      }
    }
  });

  it.skipIf(!drawn)('ekranın sesini paylaşır: başka butondan çalan ses de kartta görünür', async () => {
    const { createAudio } = fakeAudio();
    function Screen() {
      const talk = useAudio('talk.mp3');
      return (
        <>
          <SceneCard city="cairo" audio={talk} />
          <button onClick={talk.play}>Bar</button>
        </>
      );
    }
    const { container, getByRole } = await render(<Screen />, { createAudio });
    await userEvent.click(getByRole('button', { name: 'Bar' }));
    await expect.poll(() => container.querySelector('.ds-scene-card__voice[data-visible]')).not.toBeNull();
    expect(container.querySelector('.ds-audio-button[data-playing]')).not.toBeNull();
  });

  it.skipIf(!speaker)('azaltılmış harekette komşu büyümez, sesi yine görünür', async () => {
    const { container } = await render(<SceneCard city="cairo" speaker={speaker} onListen={noop} playing />, { motion: 'reduce' });
    expect(growth(container)).toBe(1);
    await expect.poll(() => getComputedStyle(container.querySelector('.ds-scene-card__voice')!).opacity).toBe('1');
  });

  it.skipIf(!drawn)('ses verilmezse buton da oyuk da yoktur', async () => {
    const { container } = await render(<SceneCard city="cairo" />);
    expect(container.querySelector('button, .ds-scene-card__notch')).toBeNull();
    expect(getComputedStyle(container.querySelector('.ds-scene-card__picture')!).borderEndStartRadius).toBe(`${tokens.image.radius.card}px`);
  });

  it('marka şehri çizmemişse yalnızca dinle butonu kalır, yerinde boşluk durmaz', async () => {
    const { container, getByRole } = await render(<SceneCard city={'my-city' as CityName} onListen={noop} />);
    await expect.element(getByRole('button', { name: 'Listen to the talk' })).toBeVisible();
    expect(container.querySelector('[role="img"]')).toBeNull();
    expect(container.querySelector('.ds-scene-card')!.getBoundingClientRect().height).toBe(button);
  });

  it.skipIf(!drawn)('marka konuşanı çizmemişse yer ve sesi görünür', async () => {
    const { container, getByRole } = await render(<SceneCard city="cairo" speaker={'my-neighbour' as NeighbourName} onListen={noop} playing />);
    await expect.element(getByRole('img', { name: 'Cairo', exact: true })).toBeVisible();
    expect(container.querySelector('.ds-scene-card__person')).toBeNull();
    const [picture, voice] = [box(container, 'picture'), box(container, 'voice')];
    expect(voice.right).toBeLessThan(picture.right);
    expect(voice.left).toBeGreaterThan(picture.left + picture.width / 2);
  });

  it.skipIf(!drawn)('kart yazıya göre dar kalınca resim çekilir: buton ve okuyucunun cümlesi kalır', async () => {
    const card = (
      <div style={{ width: 342 }}>
        <SceneCard city="cairo" onListen={noop} />
      </div>
    );
    const { container, getByRole } = await render(card);
    expect(box(container, 'picture').width).toBe(342);
    document.documentElement.style.fontSize = '200%';
    try {
      await expect.poll(() => box(container, 'picture').width).toBeLessThanOrEqual(1);
      expect(container.querySelector('.ds-scene-card')!.getBoundingClientRect().height).toBe(button);
      expect(getByRole('img', { name: 'Cairo' }).elements()).toHaveLength(1);
    } finally {
      document.documentElement.style.fontSize = '';
    }
  });

  it.skipIf(!drawn)('ses gelmezse nedeni butonun altında yazar, buton yerinden oynamaz', async () => {
    const { createAudio } = fakeAudio({ type: 'error' });
    const { container, getByRole, getByText } = await render(<SceneCard city="cairo" audio="talk.mp3" />, { createAudio });
    const listen = getByRole('button');
    const place = () => {
      const { left, top } = listen.element().getBoundingClientRect();
      return { left, top, notch: box(container, 'notch').width };
    };
    const before = place();
    await userEvent.click(listen);
    const message = getByText('No sound right now. Try again.');
    await expect.element(message).toBeVisible();
    // Buton önce basıştan kalkar.
    await expect.poll(place).toEqual(before);
    // Cümle resmin üstüne binmez, altındakini iter.
    expect(message.element().getBoundingClientRect().top).toBeGreaterThanOrEqual(box(container, 'picture').bottom);
    expect(container.querySelector('.ds-scene-card')!.getBoundingClientRect().bottom).toBeGreaterThanOrEqual(message.element().getBoundingClientRect().bottom);
  });
});
