import type { PayloadAction } from "@reduxjs/toolkit";
import type { ThunkError } from "@/shared/model";
import type {
  ConfirmEmailResponse,
  LocalLoginResponse,
  OauthLoginResponse,
  RefreshResponse,
  RegisterResponse,
} from "../types";
import { createSlice } from "@reduxjs/toolkit";
import { initialState } from "./initialState";
import {
  oauthLogin,
  localLogin,
  logout,
  refresh,
  register,
  confirmEmail,
  requestNewCode,
} from "./thunks";
import { AUTH_REDUCER_PATH } from "./constants";
import { isFulfilled, isPending, isRejected } from "@/shared/model";

const authSlice = createSlice({
  name: AUTH_REDUCER_PATH,
  initialState,
  reducers: {},
  selectors: {
    getIsLoading: (state) => state.status === "pending",
    getIsSuccess: (state) => state.status === "fulfilled",
    getIsError: (state) => state.status === "rejected",
    getIsIdle: (state) => state.status === "idle",
    getIsAuth: (state) => state.user !== null,
    getIsInit: (state) => state.isInit,
    getUser: (state) => state.user,
    getEmailToConfirm: (state) => state.emailToConfirm,
    getErrors: (state) => state.errors,
    getStatus: (state) => state.status,
  },
  extraReducers: (builder) => {
    builder
      .addCase(
        oauthLogin.fulfilled,
        (state, action: PayloadAction<OauthLoginResponse>) => {
          state.user = action.payload;
        },
      )
      .addCase(
        localLogin.fulfilled,
        (state, action: PayloadAction<LocalLoginResponse>) => {
          state.user = action.payload;
        },
      )
      .addCase(
        register.fulfilled,
        (state, action: PayloadAction<RegisterResponse>) => {
          state.emailToConfirm = action.payload.email;
        },
      )
      .addCase(
        confirmEmail.fulfilled,
        (state, action: PayloadAction<ConfirmEmailResponse>) => {
          state.user = action.payload;
          state.emailToConfirm = null;
        },
      )
      .addCase(
        refresh.fulfilled,
        (state, action: PayloadAction<RefreshResponse>) => {
          state.user = action.payload;
          state.isInit = true;
        },
      )
      .addCase(refresh.rejected, (state) => {
        state.isInit = true;
      })
      .addCase(logout.fulfilled, (state) => {
        state.user = null;
      })
      .addMatcher(isFulfilled, (state) => {
        state.status = "fulfilled";
        state.errors = [];
      })
      .addMatcher(isPending, (state) => {
        state.status = "pending";
        state.errors = [];
      })
      .addMatcher(isRejected, (state, action: PayloadAction<ThunkError>) => {
        state.status = "rejected";
        state.errors.push(action.payload);
      });
  },
});

const { reducer: authReducer, selectors } = authSlice;

const actions = {
  ...authSlice.actions,
  oauthLogin,
  localLogin,
  register,
  confirmEmail,
  requestNewCode,
  refresh,
  logout,
};

export { authReducer, selectors, actions };
