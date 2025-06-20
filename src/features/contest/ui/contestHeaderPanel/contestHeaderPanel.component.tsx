"use client";

import type { UppercaseLetter } from "@/shared/types";
import { Col, Pagination, Row } from "antd";
import { BackLink, Timer } from "@/shared/ui";
import { ROUTER_PATHS } from "@/shared/constants";
import { useContest } from "@/entities/contest";
import { useProblemParams } from "@/entities/problem";
import { useRouter } from "next/navigation";
import { useState } from "react";
import styles from "./contestHeaderPanel.module.scss";

export const ContestHeaderPanel = () => {
  const { data: contest } = useContest();
  const { problemLevel: problemLevelParam } = useProblemParams();

  const router = useRouter();

  const [currentProblemLevel, setCurrentProblemLevel] =
    useState<UppercaseLetter>(problemLevelParam);

  if (!contest) {
    return null;
  }

  const { contestId, start, end, problems } = contest;

  const handleChangeProblem = (value: number) => {
    const problemLevel = problems[value].problemLevel;

    setCurrentProblemLevel(problemLevel);

    router.push(
      ROUTER_PATHS.HOME +
        ROUTER_PATHS.CONTEST.PROBLEM(contestId.toString(), problemLevel),
    );
  };

  const currentProblemIndex = problems.findIndex(
    (problem) => problem.problemLevel === currentProblemLevel,
  );

  return (
    <Row className={styles.container} align="middle">
      <Col span={8} className={styles.startCol}>
        <BackLink
          label={"К соревнованию"}
          href={
            ROUTER_PATHS.HOME + ROUTER_PATHS.CONTEST.INDEX(contestId.toString())
          }
        />
      </Col>
      <Col span={8} className={styles.centerCol}>
        <Pagination
          align="center"
          total={problems.length}
          pageSize={1}
          current={currentProblemIndex}
          onChange={handleChangeProblem}
        />
      </Col>
      <Col span={8} className={styles.endCol}>
        <Timer start={new Date(start)} end={new Date(end)} />
      </Col>
    </Row>
  );
};
