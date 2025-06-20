import type { OauthLoginRequest } from "../../types";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { AUTH_REDUCER_PATH } from "../constants";
import { oauthLoginMutation, AUTH_API_PATHS } from "../../api";
import { joinPaths } from "@/shared/lib";

export const oauthLogin = createAsyncThunk(
  joinPaths(AUTH_REDUCER_PATH, AUTH_API_PATHS.OAUTH_LOGIN),
  async (credentials: OauthLoginRequest, { rejectWithValue, dispatch }) => {
    try {
      const { error, data } = await dispatch(oauthLoginMutation(credentials));

      if (error) {
        return rejectWithValue(error);
      }
      return data;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);
