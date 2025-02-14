import type { svgComponents } from '../../constants/svgComponents';
import type { DefaultProps } from '../../types';

export type IconProps = DefaultProps & {
  name: keyof typeof svgComponents;
  alt: string;
};
