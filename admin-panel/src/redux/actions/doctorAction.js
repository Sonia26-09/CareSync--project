import { createAsyncThunk } from "@reduxjs/toolkit";
import API from "../../api/API";

//get all doctors
export const getAllDoctors = createAsyncThunk(
  "doctor/getAllDoctors",
  async (_, thunkAPI) => {
    try {
      const res = await API.get("/doctor/get-all");
      return res.data;
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        error.message ||
        "get all doc error";

      return thunkAPI.rejectWithValue(message);
    }
  }
);


//get doctor details
export const getDoctorDetails = createAsyncThunk(
  "doctor/getDoctorDetails",
  async (id, thunkAPI) => {
    try {
      const res = await API.get(`/doctor/get-details/${id}`);
      return res.data;
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        error.message ||
        "Doctor Details Error";

      return thunkAPI.rejectWithValue(message);
    }
  }
);


//ADD DOCTOR
export const addDoctor = createAsyncThunk(
  "doctor/AddDoctor",
  async (formData, thunkAPI) => {
    try {
      const res = await API.post("/doctor/add",formData,{
        headers:{
          "Content-Type":"multipart/form-data",
        }
      });
      return res.data;
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        error.message ||
        "get all doc error";

      return thunkAPI.rejectWithValue(message);
    }
  }
);

//ADD DOCTOR
export const updateDoctor = createAsyncThunk(
  "doctor/updateDoctor",
  async ({id,formData}, thunkAPI) => {
    try {
      const res = await API.patch(`/doctor/update/${id}`,formData,{
        headers:{
          "Content-Type":"multipart/form-data",
        }
      });
      return res.data;
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        error.message ||
        "update doc error";

      return thunkAPI.rejectWithValue(message);
    }
  }
);

//DELETE DOCTOR
export const deleteDoctor = createAsyncThunk(
  "doctor/deleteDoctor",
  async (id, thunkAPI) => {
    try {
      const res = await API.delete(`/doctor/delete/${id}`)
      return res.data;
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        error.message ||
        "delete doc error";

      return thunkAPI.rejectWithValue(message);
    }
  }
);


//update status DOCTOR
export const updateStatus=createAsyncThunk(
  "doctor/updateStatus",
  async ({id,availableStatus}, thunkAPI) => {
    try {
      const res = await API.patch(`/doctor/update-status/${id}`,availableStatus);
      return res.data;
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        error.message ||
        "update  status doc error";

      return thunkAPI.rejectWithValue(message);
    }
  }
);