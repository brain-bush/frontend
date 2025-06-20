import type { NoticeTagSettings } from "./noticeTag.types";
import { SettingOutlined } from "@ant-design/icons";

export const NOTICE_TAG_SETTINGS: NoticeTagSettings = {
  update: {
    color: "blue",
    children: "Технические обновления",
    icon: <SettingOutlined />,
  },
};
