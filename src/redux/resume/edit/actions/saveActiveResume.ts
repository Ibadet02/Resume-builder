import { createAsyncThunk } from "@reduxjs/toolkit";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "../../../../firebase/config";
import { EditState } from "../../resumeTypes";

export const saveActiveResume = createAsyncThunk(
  "resumes/saveActiveResume",
  async (_, { getState, rejectWithValue }) => {
    const state = getState() as { edit: EditState};
    console.log(state);
    const activeResume = state.edit.activeResume;

    

    if (!activeResume) {
      return rejectWithValue("No active resume to save");
    }

    try {
      const resumeRef = doc(db, "Resumes", activeResume.id);
      await updateDoc(resumeRef, {
        resumeState: activeResume.resumeState,
      });
      return activeResume;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);
