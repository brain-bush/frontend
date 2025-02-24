import { Col, Row } from 'antd';
import { BackToContestLink } from '@/features/contest';
import styles from './contestHeaderPanel.module.scss';

export const ContestHeaderPanel = () => {
  return (
    <Row className={styles.container} align="middle">
      <Col span={8} style={{ justifySelf: 'start' }}>
        <BackToContestLink contestId={'123'} />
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
