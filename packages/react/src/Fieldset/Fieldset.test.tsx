import { userEvent } from 'vitest/browser';
import { describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { Button } from '../Button/Button.tsx';
import { Checkbox } from '../Checkbox/Checkbox.tsx';
import { TextField } from '../TextField/TextField.tsx';
import { Fieldset } from './Fieldset.tsx';

describe('Fieldset', () => {
  it('başlık grubun adıdır, açıklaması ve sonucu bağlıdır', async () => {
    const { getByRole, container } = await render(
      <Fieldset legend="Your child" description="Only you can see this." status="not-yet" message="Add a name to go on.">
        <TextField label="Name" />
        <TextField label="School" optional />
      </Fieldset>,
    );
    await expect.element(getByRole('group', { name: 'Your child' })).toHaveAccessibleDescription('Only you can see this. Add a name to go on.');
    await expectNoAxeProblems(container);
  });

  it('kapanınca içindeki her alan ve buton hem kapanır hem kapalı görünür', async () => {
    const onPress = vi.fn();
    const { getByRole, container } = await render(
      <Fieldset legend="Your child" disabled>
        <TextField label="Name" />
        <Checkbox label="Weekly report" />
        <Button onPress={onPress}>Add a photo</Button>
      </Fieldset>,
    );
    await expect.element(getByRole('textbox')).toBeDisabled();
    await expect.element(getByRole('checkbox')).toBeDisabled();
    expect(container.querySelector('.ds-field__box')).toHaveAttribute('data-disabled');
    expect(container.querySelector('.ds-button')).toHaveAttribute('data-disabled');
    await userEvent.click(container.querySelector('.ds-button')!, { force: true });
    expect(onPress).not.toHaveBeenCalled();
    await expectNoAxeProblems(container);
  });
});
