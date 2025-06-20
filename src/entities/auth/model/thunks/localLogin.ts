import type { LocalLoginRequest } from "../../types";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { AUTH_REDUCER_PATH } from "../constants";
import { localLoginMutation, AUTH_API_PATHS } from "../../api";
import { joinPaths } from "@/shared/lib";

export const localLogin = createAsyncThunk(
  joinPaths(AUTH_REDUCER_PATH, AUTH_API_PATHS.LOCAL_LOGIN),
  async (credentials: LocalLoginRequest, { rejectWithValue, dispatch }) => {
    try {
      const { error, data } = await dispatch(localLoginMutation(credentials));

      if (error) {
        return rejectWithValue(error);
      }
      return data;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);
