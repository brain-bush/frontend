import type { PolicyAgreementProps } from './policyAgreement.types';
import { ROUTER_PATHS } from '../../constants';
import { Link as UiLink } from '../link';
import { CONTEXT_WORD } from './policyAgreement.constants';
import Paragraph from 'antd/es/typography/Paragraph';
import Link from 'next/link';
import styles from './policyAgreement.module.scss';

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
