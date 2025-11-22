import { createAsyncThunk } from "@reduxjs/toolkit";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../../../firebase/config";
import { Resume } from "../../resumeTypes";

export const fetchResumeById = createAsyncThunk(
  "resumes/fetchResumeById",
  async (resumeId: string, { rejectWithValue }) => {
    try {
      const docRef = doc(db, "Resumes", resumeId);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        return { id: resumeId, ...docSnap.data() } as Resume;
      } else {
        throw new Error("Resume not found");
      }
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);
