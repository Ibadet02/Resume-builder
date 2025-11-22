import { createSlice } from "@reduxjs/toolkit";
import { ListState } from "../resumeTypes";
import { fetchResumes } from "./actions/fetchResumes";
import { createResume } from "./actions/createResume";

const initialState: ListState = {
  list: [],
  loading: false,
  error: null,
};

const listSlice = createSlice({
  name: "list",
  initialState,
  reducers: {},

  extraReducers(builder) {
    builder

      // Fetch resumes
      .addCase(fetchResumes.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchResumes.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.list = action.payload;
      })
      .addCase(fetchResumes.rejected, (state, action) => {
        state.list = [];
        state.loading = false;
        state.error = action.payload as string;
      })

      // Create resume
      .addCase(createResume.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createResume.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.list.push(action.payload);
      })
      .addCase(createResume.rejected, (state, action) => {
        state.error = action.payload as string;
        state.loading = false;
      });
  },
});


export default listSlice.reducer;
