import { useEffect, useState } from 'react';
import { useAppDispatch } from '@/shared/model';
import { actions, useEmailToConfirm } from '@/entities/auth';
import Link from 'antd/es/typography/Link';
import styles from './optTimer.module.scss';

export const OPTTimer = () => {
  const dispatch = useAppDispatch();
  const emailToConfirm = useEmailToConfirm();

  const [timer, setTimer] = useState(120);
  const [isResendDisabled, setIsResendDisabled] = useState(true);

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    } else {
      setIsResendDisabled(false);
    }
  }, [timer]);

  const handleResend = () => {
    setTimer(120);
    setIsResendDisabled(true);
    if (emailToConfirm) {
      dispatch(actions.requestNewCode({ email: emailToConfirm }));
    }
  };

  return (
    <Link
      onClick={handleResend}
      disabled={isResendDisabled}
      className={styles.timerBtn}>
      {isResendDisabled
        ? `Запросить код повторно (${timer} сек)`
        : 'Запросить код повторно'}
    </Link>
  );
};
