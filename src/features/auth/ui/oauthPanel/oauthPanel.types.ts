import type { CONTEXT_WORD } from "./oauthPanel.constants";

export type OauthPanelProps = {
  context: keyof typeof CONTEXT_WORD;
};
