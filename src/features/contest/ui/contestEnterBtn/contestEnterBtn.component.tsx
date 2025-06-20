"use client";

import type { ContestEnterBtnProps } from "./contestEnterBtn.types";
import { Button, message } from "antd";
import { useRouter } from "next/navigation";
import { ROUTER_PATHS } from "@/shared/constants";
import { useAppDispatch, useAppSelector } from "@/shared/model";
import { registerUserForContestMutation } from "@/entities/contest";
import { useCallback } from "react";
import { getContestEnterBtnLabel } from "./lib";
import { selectors } from "@/entities/auth";
import styles from "./contestEnterBtn.module.scss";
import { useNotifyMessage } from "@/shared/hooks";
import { useUser } from "@/entities/auth";

export const ContestEnterBtn = ({
  status,
  isUserRegistered,
  contestId,
  name,
}: ContestEnterBtnProps) => {
  const router = useRouter();

  const isAuth = useAppSelector(selectors.getIsAuth);

  const [messageApi, contextHolder] = message.useMessage();

  const dispatch = useAppDispatch();

  const {
    openSuccessNotification,
    openErrorNotification,
    contextHolder: contextHolder123,
  } = useNotifyMessage();

  const isDisabled =
    (isUserRegistered && status === "upcoming") ||
    (!isUserRegistered && status === "ongoing") ||
    status === "counting";

  const user = useUser();

  const handleClick = useCallback(async () => {
    console.log("data", user);
    if (!isAuth) {
      messageApi.error("Необходимо авторизироваться");
    }

    if (isDisabled) {
      return;
    }

    if (status === "upcoming" && !isUserRegistered) {
      console.log("NAME:", name);
      //! !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!! ТУТ НАДО ВОРКАТЬ
      try {
        await dispatch(registerUserForContestMutation(contestId)).unwrap();
        openSuccessNotification(
          <>{name}</>,
          <>
            Вы зарегестрированы на соревновние {name}. Напоминание придет вам на
            почту {user?.socials.email} за час до начала.{" "}
          </>,
          <>Хорошо</>,
        );
      } catch (e) {
        console.error(e);
        openErrorNotification("Упс! Что то пошло не так");
        // messageApi.error("Не удалось регнуть")
      }
    }

    if (status === "ongoing" && isUserRegistered) {
      router.push(
        ROUTER_PATHS.HOME + ROUTER_PATHS.CONTEST.INDEX(contestId.toString()),
      );
    }

    if (status === "archive") {
      router.push(
        ROUTER_PATHS.HOME + ROUTER_PATHS.CONTEST.MONITOR(contestId.toString()),
      );
    }
  }, [
    dispatch,
    router,
    isUserRegistered,
    status,
    contestId,
    name,
    isAuth,
    messageApi,
    isDisabled,
    openErrorNotification,
    openSuccessNotification,
    user,
  ]);

  const label = getContestEnterBtnLabel(status, isUserRegistered);

  return (
    <>
      {contextHolder}
      {contextHolder123}
      <Button
        size="large"
        onClick={handleClick}
        className={styles.btn}
        disabled={isDisabled}
      >
        {label}
      </Button>
    </>
  );
};
