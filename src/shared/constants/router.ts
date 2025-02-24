import { joinPaths } from '../lib';

export const ROUTER_PATHS = {
  HOME: '/',
  LOGIN: 'login',
  REGISTER: {
    INDEX: 'register',
    CONFIRM_EMAIL: 'confirm-email',
  },
  CONFIRM_EMAIL: 'confirm-email',
  PASSWORD_RESTORE: 'password-restore',
  PRIVACY: 'privacy',
  YA_OAUTH_HELP: 'ya-oauth-help',
  PROFILE: 'profile',
  SETTINGS: 'settings',
  CONTESTS: 'contests',
  CONTEST: (id: string | number) => joinPaths('contests', String(id)),
  CONTEST_PROBLEM: (contestId: string | number, problemId: string | number) =>
    joinPaths('contests', String(contestId), 'problem', String(problemId)),
} as const;
