import type { MenuProps } from "antd";
import type { LanguageId } from "../../types";

export type LanguageDropdownProps = {
  onClick: MenuProps["onClick"];
  isLoading?: boolean;
  languages?: LanguageId[];
  selectedLanguage?: LanguageId;
};
