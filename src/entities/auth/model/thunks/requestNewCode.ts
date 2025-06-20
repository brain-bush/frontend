import type { RequestNewCodeRequest } from "../../types";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { AUTH_REDUCER_PATH } from "../constants";
import { requestNewCodeMutation, AUTH_API_PATHS } from "../../api";
import { joinPaths } from "@/shared/lib";

export const requestNewCode = createAsyncThunk(
  joinPaths(AUTH_REDUCER_PATH, AUTH_API_PATHS.REGISTER.REQUEST_NEW_CODE),
  async (credentials: RequestNewCodeRequest, { rejectWithValue, dispatch }) => {
    try {
      const { error, data } = await dispatch(
        requestNewCodeMutation(credentials),
      );

      if (error) {
        return rejectWithValue(error);
      }
      return data;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);
