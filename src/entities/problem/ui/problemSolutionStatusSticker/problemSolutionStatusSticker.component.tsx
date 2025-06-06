import type { ProblemSolutionStatusStickerProps } from './problemSolutionStatusSticker.types';
import {
  ErrorSquareSvg,
  QuestionSquareSvg,
  SuccessSquareSvg,
} from '@/shared/assets';
import Image from 'next/image';
import styles from './problemSolutionStatusSticker.module.scss';

export const ProblemSolutionStatusSticker = ({
  checkResult,
}: ProblemSolutionStatusStickerProps) => {
  const imgProps = { src: ErrorSquareSvg, alt: 'Решение неверное' };

  if (checkResult === 'OK') {
    imgProps.src = SuccessSquareSvg;
    imgProps.alt = 'Решение верное';
  } else if (checkResult === 'checking') {
    imgProps.src = QuestionSquareSvg;
    imgProps.alt = 'Решение на проверке';
  }

  return (
    <div className={styles.container}>
      <Image {...imgProps} />
    </div>
  );
};
