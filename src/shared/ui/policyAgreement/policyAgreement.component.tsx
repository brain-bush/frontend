import { default as UiLink } from 'antd/es/typography/Link';
import Paragraph from 'antd/es/typography/Paragraph';
import styles from './policyAgreement.module.scss';

export const PolicyAgreement = () => {
  return (
    <Paragraph className={styles.privacyText} type="secondary">
      Я согласен с&nbsp;
      <UiLink
        type="secondary"
        className={styles.privacyLink}
        href={'https://ladderenjoyers.ru/policy'}
        target="_blank"
        rel="noopener noreferrer">
        Политикой обработки персональных данных ООО «ЛАДДЕР ЭНДЖОЕРС»
      </UiLink>
      .
    </Paragraph>
  );
};
