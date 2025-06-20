import type { ISODate } from "@/shared/types";

export type NoticeId = number;

export type NoticeType = "message" | "update";

export type Notice = {
  noticeId: NoticeId;
  type: NoticeType;
  text: string;
  date: ISODate;
  isRead: boolean;
};
