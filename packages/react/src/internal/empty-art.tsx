import { isCharacterPose, type EmptyStateProps } from '@ds/core';
import { CharacterStage } from '../CharacterStage/CharacterStage.tsx';
import { Icon } from '../Icon/Icon.tsx';

export type EmptyArtProps = Pick<EmptyStateProps, 'character'> & Required<Pick<EmptyStateProps, 'icon' | 'size'>>;

/** Boş ekranın çizimi: karakter ya da "burası dolacak" diyen kesik çizgili damga yeri. */
export const EmptyArt = ({ icon, character, size }: EmptyArtProps) =>
  character ? (
    <CharacterStage {...(isCharacterPose(character) ? { pose: character } : { motion: character })} size={size === 'lg' ? 'xl' : size} alt="" />
  ) : (
    <span className="ds-empty-state__place" data-size={size}>
      <Icon icon={icon} size={size} tone="primary" />
    </span>
  );
