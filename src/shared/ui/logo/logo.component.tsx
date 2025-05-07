import type { LogoProps } from './logo.types';
import { LogoSvg } from '../../assets';
import Image from 'next/image';

export const Logo = ({ ...props }: LogoProps) => {
  return <Image src={LogoSvg} alt="Brain Bush" {...props} />;
};
