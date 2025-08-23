import type { PolicyAgreementProps } from './policyAgreement.types';
import { ROUTER_PATHS } from '../../constants';
import { default as UiLink } from 'antd/es/typography/Link';
import { CONTEXT_WORD } from './policyAgreement.constants';
import Paragraph from 'antd/es/typography/Paragraph';
import Link from 'next/link';
import styles from './policyAgreement.module.scss';

export const PolicyAgreement = ({ context }: PolicyAgreementProps) => {
  return (
    <Paragraph className={styles.privacyText} type="secondary">
      При&nbsp;{CONTEXT_WORD[context]}&nbsp;Вы автоматически соглашаетесь с
      условиями&nbsp;
      <Link
        href={ROUTER_PATHS.HOME + ROUTER_PATHS.PRIVACY}
        legacyBehavior
        passHref>
        <UiLink type="secondary" className={styles.privacyLink}>
          пользовательского соглашения
        </UiLink>
      </Link>
      .
    </Paragraph>
  );
};
