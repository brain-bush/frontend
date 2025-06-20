import type { ConfirmEmailRequest } from "../../types";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { AUTH_REDUCER_PATH } from "../constants";
import { confirmEmailMutation, AUTH_API_PATHS } from "../../api";
import { joinPaths } from "@/shared/lib";

export const confirmEmail = createAsyncThunk(
  joinPaths(AUTH_REDUCER_PATH, AUTH_API_PATHS.REGISTER.CONFIRM_EMAIL),
  async (credentials: ConfirmEmailRequest, { rejectWithValue, dispatch }) => {
    try {
      const { error, data } = await dispatch(confirmEmailMutation(credentials));

      if (error) {
        return rejectWithValue(error);
      }
      return data;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);
