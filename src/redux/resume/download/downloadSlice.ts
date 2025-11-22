import { createSlice } from "@reduxjs/toolkit";
import { DownloadState } from "../resumeTypes";
import { downloadResume } from "./actions/downloadResume";

const initialState: DownloadState = {
  loading: false,
  error: null,
  success: true,
};

const downloadSlice = createSlice({
  name: "download",
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(downloadResume.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(downloadResume.fulfilled, (state) => {
        state.loading = false;
        state.success = true;
      })
      .addCase(downloadResume.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
        state.success = false;
      });
  },
});

export default downloadSlice.reducer;
