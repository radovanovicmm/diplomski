import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import { simulationApi } from "../api/simulationApi";

export const runSimulation = createAsyncThunk(
  "simulation/runSimulation",
  async (payload, { rejectWithValue }) => {
    try {
      return await simulationApi.runSimulation(payload);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
          "Greška prilikom pokretanja simulacije.",
      );
    }
  },
);

const initialState = {
  result: null,
  loading: false,
  error: null,
};

const simulationSlice = createSlice({
  name: "simulation",
  initialState,
  reducers: {
    clearSimulationResult: (state) => {
      state.result = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(runSimulation.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(runSimulation.fulfilled, (state, action) => {
        state.loading = false;
        state.result = action.payload;
      })
      .addCase(runSimulation.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearSimulationResult } = simulationSlice.actions;
export default simulationSlice.reducer;
