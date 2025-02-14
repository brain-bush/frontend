import type { IconProps } from './icon.types';
import { svgComponents } from '../../constants';
import Image from 'next/image';

export const Icon = ({ name, alt }: IconProps) => {
  return <Image priority src={svgComponents[name]} alt={alt} />;
};
