import { act, userEvent } from '@testing-library/react-native';
import { trMessages, type AudioAdapterEvent, type CreateAudio } from '@ds/core';
import { getTokens } from '@ds/tokens/native';
import { Dimensions, Pressable, StyleSheet } from 'react-native';
import { render } from '../../test/render.tsx';
import { useAudio } from '../internal/use-audio.ts';
import { Stack } from '../Stack/Stack.tsx';
import { QuestionHeader } from './QuestionHeader.tsx';

/** Basınca hemen çalan, gerçek bir çalıcı gibi durabilen ses. */
function fakeAudio() {
  const calls: string[] = [];
  let emit: (event: AudioAdapterEvent) => void = () => {};
  const createAudio: CreateAudio = (_source, send) => {
    emit = send;
    return { play: () => { calls.push('play'); send({ type: 'playing' }); }, pause: () => calls.push('pause'), seek: (at) => calls.push(`seek ${at}`), setRate: () => {}, dispose: () => {} };
  };
  return { calls, createAudio, say: (event: AudioAdapterEvent) => act(async () => emit(event)) };
}

describe('QuestionHeader', () => {
  it('soru başlıktır, okuyucu önce sorunun sırasını söyler', async () => {
    const { getByRole } = await render(<QuestionHeader position={{ value: 6, total: 10 }}>What is the talk about?</QuestionHeader>);
    expect(getByRole('heading', { name: 'Question 6 of 10. What is the talk about?' })).toBeOnTheScreen();
    const own = await render(<QuestionHeader position="Word 2 of 3">Say the word.</QuestionHeader>, { locale: 'tr' });
    expect(own.getByRole('heading', { name: 'Word 2 of 3. Say the word.' })).toBeOnTheScreen();
    const turkish = await render(<QuestionHeader position={{ value: 6, total: 10 }}>Say the word.</QuestionHeader>, { locale: 'tr' });
    expect(turkish.getByRole('heading', { name: `${trMessages.QuestionHeader.position(6, 10)}. Say the word.` })).toBeOnTheScreen();
  });

  it('geniş ekranda soru tek uzun satıra yayılmaz, sınır yazıyla büyür', async () => {
    // Jest'in penceresinde yazı iki katıdır.
    const { getByRole } = await render(<QuestionHeader>What will the girl do after her music lesson?</QuestionHeader>);
    expect(getByRole('heading')).toHaveStyle({ maxWidth: 2 * getTokens().questionHeader.maxWidth });
  });

  it('sorunun en dar yeri yazıyla birlikte büyür: kalan yer ondan azsa dinle butonunun altına iner', async () => {
    const window = jest.spyOn(Dimensions, 'get').mockReturnValue({ width: 390, height: 844, scale: 3, fontScale: 2 });
    const { getByRole, getByTestId, update } = await render(<QuestionHeader onListen={() => {}} testID="question">Where is the cat?</QuestionHeader>);
    expect(getByTestId('question')).toHaveStyle({ flexDirection: 'row-reverse', flexWrap: 'wrap-reverse' });
    // Yoga satırı ancak küçülmeyen genişliğe bakıp böler.
    expect(getByRole('heading')).toHaveStyle({ width: 2 * getTokens().questionHeader.textWidth, maxWidth: '100%', flexGrow: 1, flexShrink: 0 });
    // En uzun kelime sınırdan genişse taban odur: kelime bölünmez, küçülmez, alta iner.
    await update(<QuestionHeader onListen={() => {}}>Where is the photographer?</QuestionHeader>);
    expect((StyleSheet.flatten(getByRole('heading').props.style) as { width: number }).width).toBeGreaterThan(2 * getTokens().questionHeader.textWidth);
    // Eni içindekinden gelen dizide sınır yazılmaz: başlık ona kadar daralırdı.
    await update(
      <Stack align="center">
        <QuestionHeader onListen={() => {}}>Where is the cat?</QuestionHeader>
      </Stack>,
    );
    expect(getByRole('heading')).not.toHaveStyle({ flexGrow: 1 });
    window.mockRestore();
  });

  it('ses yoksa dinle butonu da yoktur', async () => {
    const { queryByRole } = await render(<QuestionHeader>Where is the cat?</QuestionHeader>);
    expect(queryByRole('button')).toBeNull();
  });

  it('dinle butonu uygulamaya haber verir; dokunuş yalnızca hissedilir', async () => {
    const onListen = jest.fn();
    const { getByRole, play } = await render(<QuestionHeader onListen={onListen}>Where is the cat?</QuestionHeader>);
    await userEvent.press(getByRole('button', { name: 'Listen to the question' }));
    expect(onListen).toHaveBeenCalledTimes(1);
    expect(play.mock.calls).toEqual([['listen']]);
  });

  it('ekranın sesini çubuktaki butonla paylaşır: susturmaz, yeniden dokununca baştan başlatır, gelmezse söyler', async () => {
    const { calls, createAudio, say } = fakeAudio();
    function Screen() {
      const talk = useAudio('talk.mp3');
      return (
        <>
          <QuestionHeader audio={talk}>Where is the cat?</QuestionHeader>
          <Pressable role="button" aria-label="Bar" onPress={talk.play} />
        </>
      );
    }
    const { getByRole, getByText } = await render(<Screen />, { createAudio });
    const listen = () => userEvent.press(getByRole('button', { name: 'Listen to the question' }));
    await listen();
    expect(calls.filter((call) => call !== 'seek 0')).toEqual(['play']);

    calls.length = 0;
    await listen();
    expect(calls).toEqual(['seek 0']);

    await say({ type: 'ended' });
    await userEvent.press(getByRole('button', { name: 'Bar' }));
    expect(calls).toContain('play');
    expect(calls).not.toContain('pause');

    await say({ type: 'error' });
    expect(getByText('No sound right now. Try again.')).toBeOnTheScreen();
  });

  it('`onListen` ve `playing` ile verilen ses de susmaz', async () => {
    const { calls, createAudio } = fakeAudio();
    function Screen() {
      const talk = useAudio('talk.mp3');
      return <QuestionHeader onListen={talk.toggle} playing={talk.playing}>Where is the cat?</QuestionHeader>;
    }
    const { getByRole } = await render(<Screen />, { createAudio });
    await userEvent.press(getByRole('button'));
    expect(calls).toEqual(['play']);
  });
});
