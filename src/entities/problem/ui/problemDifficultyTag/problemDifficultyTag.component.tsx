import type { ProblemDifficultyTagProps } from "./problemDifficultyTag.types";
import { problemDifficultyTagMetrics } from "./problemDifficultyTag.constants";
import { Tag } from "antd";

export const ProblemDifficultyTag = ({
  probemDifficulty,
  ...props
}: ProblemDifficultyTagProps) => {
  const tagMetrcis = problemDifficultyTagMetrics[probemDifficulty];

  return (
    <Tag color={tagMetrcis.color} {...props}>
      {tagMetrcis.label}
    </Tag>
  );
};
