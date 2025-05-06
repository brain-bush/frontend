import type { FlexPropsOmitChildren } from '../../types';

export type IconTextProps = FlexPropsOmitChildren & {
  icon: React.ReactNode;
  text: string;
};
