import type { TabsProps } from 'antd';

export type TabsPropsExcludeUndefined = Exclude<TabsProps['items'], undefined>;
