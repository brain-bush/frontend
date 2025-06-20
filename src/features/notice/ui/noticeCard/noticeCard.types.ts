import type { FlexPropsOmitChildren } from "@/shared/types";
import type { Notice } from "@/entities/user";

export type NoticeCardProps = FlexPropsOmitChildren & {
  notice: Notice;
};
