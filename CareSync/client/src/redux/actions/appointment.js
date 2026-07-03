import { createAsyncThunk } from "@reduxjs/toolkit";
import API from "../../api/API";


//get all appointment
export const getAllAppointments = createAsyncThunk(
  "appointment/getAllAppointments",
  async (_, thunkAPI) => {
    try {
      const res = await API.get("/appointment/get-all");
      return res.data;
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        error.message ||
        "get all appointments error";

      return thunkAPI.rejectWithValue(message);
    }
  }
);


//get Appointment details
export const getAppointmentDetails = createAsyncThunk(
  "appointment/getAppointmentDetails",
  async (id, thunkAPI) => {
    try {
      const res = await API.get(`/appointment/get-details/${id}`);
      return res.data;
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        error.message ||
        "Appointment Details Error";

      return thunkAPI.rejectWithValue(message);
    }
  }
);

//uppdate  appointment status
export const updateAppointmentStatus = createAsyncThunk(
  "appointment/updateAppointmentStatus",
  async ({ id, appointmentStatus }, thunkApi) => {
    try {
      const res = await API.patch(
        `/appointment/update-status/${id}`,{
        appointmentStatus
    });

      return res.data;
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.message ||
        "update appointment/update-status status doc error";

      return thunkApi.rejectWithValue(message);
    }
  }
);
