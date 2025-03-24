import { Col, Row } from 'antd';
import { BackLink } from '@/shared/ui';
import { ROUTER_PATHS } from '@/shared/constants';
import styles from './contestHeaderPanel.module.scss';

export const ContestHeaderPanel = () => {
  return (
    <Row className={styles.container} align="middle">
      <Col span={8} style={{ justifySelf: 'start' }}>
        <BackLink
          label={'К соревнованию'}
          href={ROUTER_PATHS.HOME + ROUTER_PATHS.CONTEST.INDEX('123')}
        />
      </Col>
      <Col span={8} style={{ textAlign: 'center' }}>
        пагинация
      </Col>
      <Col span={8} style={{ textAlign: 'end' }}>
        таймер
      </Col>
    </Row>
  );
};
