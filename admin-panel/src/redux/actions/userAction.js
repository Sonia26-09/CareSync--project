import { createAsyncThunk } from "@reduxjs/toolkit";
import API from "../../api/API";

// Get All Users
export const getAllUsers = createAsyncThunk(
  "user/getAllUsers",
  async (_, thunkAPI) => {
    try {
      const res = await API.get("/user/get-all");
      return res.data;
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        error.message ||
        "Get All Users Error";

      return thunkAPI.rejectWithValue(message);
    }
  }
);


// Get All Users
export const getStats = createAsyncThunk(
  "user/getStats",
  async (_, thunkAPI) => {
    try {
      const res = await API.get("/user/get-stats");
      return res.data;
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        error.message ||
        "get-stats error";

      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Get User Details
export const getUserDetails = createAsyncThunk(
  "user/getUserDetails",
  async (id, thunkAPI) => {
    try {
      const res = await API.get(`/user/get-user/${id}`);
      return res.data;
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        error.message ||
        "User Details Error";

      return thunkAPI.rejectWithValue(message);
    }
  }
);