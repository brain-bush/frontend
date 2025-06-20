"use client";

import { useEffect, useState } from "react";
import { useAppDispatch } from "@/shared/model";
import { actions, useEmailToConfirm } from "@/entities/auth";
import { SECONDS_BEFORE_RESEND_OTP } from "./OTPTimer.constants";
import Link from "antd/es/typography/Link";
import styles from "./OTPTimer.module.scss";

export const OTPTimer = () => {
  const dispatch = useAppDispatch();
  const emailToConfirm = useEmailToConfirm();

  const [timer, setTimer] = useState(SECONDS_BEFORE_RESEND_OTP);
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
    setTimer(SECONDS_BEFORE_RESEND_OTP);
    setIsResendDisabled(true);

    if (emailToConfirm) {
      dispatch(actions.requestNewCode({ email: emailToConfirm }));
    }
  };

  return (
    <Link
      onClick={handleResend}
      disabled={isResendDisabled}
      className={styles.timerBtn}
    >
      {isResendDisabled
        ? `Запросить код повторно (${timer} сек)`
        : "Запросить код повторно"}
    </Link>
  );
};
