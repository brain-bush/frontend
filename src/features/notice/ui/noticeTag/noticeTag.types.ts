import type { NoticeType } from "@/entities/user";
import type { TagProps } from "antd";

type NoticeTagType = Exclude<NoticeType, "message">;

export type NoticeTagProps = TagProps & {
  type: NoticeTagType;
};

type TagSettings = Pick<TagProps, "color" | "icon" | "children">;

export type NoticeTagSettings = Record<NoticeTagType, TagSettings>;
