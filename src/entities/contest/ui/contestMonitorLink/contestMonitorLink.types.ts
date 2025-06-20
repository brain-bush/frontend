import type { ContestId } from "../../types";
import type { ButtonProps } from "antd";

export type ContestMonitorLinkProps = ButtonProps & {
  contestId: ContestId;
};
