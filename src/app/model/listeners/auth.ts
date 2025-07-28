import { confirmEmail, localLogin, oauthLogin, logout } from '@/entities/auth';
import { CONTEST_TAGS, contestApi } from '@/entities/contest';
import { isAnyOf, createListenerMiddleware } from '@reduxjs/toolkit';

export const authListeners = createListenerMiddleware();

authListeners.startListening({
  matcher: isAnyOf(
    localLogin.fulfilled,
    oauthLogin.fulfilled,
    confirmEmail.fulfilled,
    logout.fulfilled
  ),
  effect: async (_, listenerApi) => {
    listenerApi.dispatch(
      contestApi.util.invalidateTags([{ type: CONTEST_TAGS.CONTESTS_LIST }])
    );
  },
});
