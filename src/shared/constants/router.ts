import type { UppercaseLetter } from '../types';
import { joinPaths } from '../lib';

const REGISTER_ROUTER_SEGMENT = 'register';
const CONTEST_ROUTER_SEGMENT = 'contest';

export const ROUTER_PATHS = {
  HOME: '/',
  ABOUT_US: 'about-us',
  LOGIN: 'login',
  REGISTER: {
    INDEX: REGISTER_ROUTER_SEGMENT,
    CONFIRM_EMAIL: joinPaths(REGISTER_ROUTER_SEGMENT, 'confirm-email'),
  },
  PASSWORD_RESTORE: 'password-restore',
  PRIVACY: 'privacy',
  YA_OAUTH_HELP: 'ya-oauth-help',
  SETTINGS: 'settings',
  PROFILE: (nickname: string) => joinPaths('profile', nickname),
  CONTESTS: 'contests',
  CONTEST: {
    INDEX: (id: string) => joinPaths(CONTEST_ROUTER_SEGMENT, id),
    PROBLEM: (contestId: string, problemLevel: UppercaseLetter) =>
      joinPaths(CONTEST_ROUTER_SEGMENT, contestId, 'problem', problemLevel),
    MONITOR: (id: string) => joinPaths(CONTEST_ROUTER_SEGMENT, id, 'monitor'),
  },
  INTERACTIVE_GAMES: (userId: string, nickname: string) =>
    'interactive_games' + `?userId=${userId}&nickname=${nickname}`,
} as const;
