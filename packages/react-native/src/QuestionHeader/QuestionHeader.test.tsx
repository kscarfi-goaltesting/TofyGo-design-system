import { userEvent } from '@testing-library/react-native';
import { render } from '../../test/render.tsx';
import { QuestionHeader } from './QuestionHeader.tsx';

describe('QuestionHeader', () => {
  it('soru başlıktır, okuyucu önce sorunun sırasını söyler', async () => {
    const { getByRole } = await render(<QuestionHeader position="Question 6 of 10">What is the talk about?</QuestionHeader>);
    expect(getByRole('heading', { name: 'Question 6 of 10. What is the talk about?' })).toBeOnTheScreen();
  });

  it('ses yoksa dinle butonu da yoktur', async () => {
    const { queryByRole } = await render(<QuestionHeader>Where is the cat?</QuestionHeader>);
    expect(queryByRole('button')).toBeNull();
  });

  it('dinle butonu uygulamaya haber verir ve tıklama sesi istemez', async () => {
    const onListen = jest.fn();
    const { getByRole, onSound } = await render(<QuestionHeader onListen={onListen}>Where is the cat?</QuestionHeader>);
    await userEvent.press(getByRole('button', { name: 'Listen to the question' }));
    expect(onListen).toHaveBeenCalledTimes(1);
    expect(onSound).not.toHaveBeenCalled();
  });
});
