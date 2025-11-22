import { createAsyncThunk } from "@reduxjs/toolkit";
import { collection, doc, setDoc } from "firebase/firestore";
import { auth, db } from "../../../../firebase/config";
import { INITIAL_RESUME_STATE } from "../../../../constants/INITIAL_RESUME_STATE";
import { Resume } from "../../resumeTypes";

export const createResume = createAsyncThunk<Resume, void>(
  "resumes/createResume",
  async (_, { rejectWithValue }) => {
    try {
      console.log("createResume");
      const user = auth.currentUser;

      if (!user) {
        throw new Error("Failed to create a resume");
      }

      const userId = user.uid;
      const docRef = doc(collection(db, "Resumes"));
      const resumeId = docRef.id;

      const resume = {
        id: resumeId,
        userId,
        name: "Untitled",
        resumeState: INITIAL_RESUME_STATE,
      };

      await setDoc(docRef, resume);

      return resume;
    } catch (error) {
      return rejectWithValue(`${error}: Failed to create a resume`);
    }
  }
);
