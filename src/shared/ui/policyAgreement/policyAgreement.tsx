'use client';

import type { PolicyAgreementProps } from './policyAgreement.types';
import { ROUTER_PATHS } from '../../constants';
import { Typography } from 'antd';
import { Link as UiLink } from '../link';
import { CONTEXT_WORD } from './policyAgreement.constants';
import Link from 'next/link';
import styles from './policyAgreement.module.scss';

const { Paragraph } = Typography;

export const PrivacyAgreement = ({
  context = 'login',
}: PolicyAgreementProps) => {
  return (
    <Paragraph className={styles.privacyText}>
      При&nbsp;{CONTEXT_WORD[context]}&nbsp;Вы автоматически соглашаетесь
      с&nbsp;
      <Link
        href={ROUTER_PATHS.HOME + ROUTER_PATHS.PRIVACY}
        legacyBehavior
        passHref>
        <UiLink className={styles.privacyLink}>условиями</UiLink>
      </Link>
      &nbsp;пользовательского соглашения.
    </Paragraph>
  );
};
