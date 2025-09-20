'use client';

import { FasieLogoSvg } from '@/shared/ui';
import { Flex } from 'antd';
import { Footer as UiFooter } from 'antd/es/layout/layout';
import { usePathname } from 'next/navigation';
import Paragraph from 'antd/es/typography/Paragraph';
import styles from './footer.module.scss';

export const Footer = () => {
  const pathname = usePathname() ?? '';

  const hidden = /^\/contest\/\d+\/problem\/[A-Z]$/.test(pathname);
  if (hidden) {
    return null;
  }

  return (
    <UiFooter className={styles.footer}>
      <Flex gap="middle" align="center" className={styles.content}>
        <FasieLogoSvg className={styles.image} />
        <Paragraph className={styles.text} type="secondary">
          Проект создан при поддержке Федерального государственного бюджетного
          учреждения &laquo;Фонд содействия развитию малых форм предприятий в
          научно-технической сфере в рамках программы &laquo;Студенческий
          стартап&raquo; федерального проекта &laquo;Платформа университетского
          технологического предпринимательства&raquo;.
        </Paragraph>
      </Flex>
    </UiFooter>
  );
};
