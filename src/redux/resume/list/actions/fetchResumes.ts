import { createAsyncThunk } from "@reduxjs/toolkit";
import { collection, getDocs, query, where } from "firebase/firestore";
import { Resume } from "../../resumeTypes";
import { auth, db } from "../../../../firebase/config";

export const fetchResumes = createAsyncThunk<Resume[], void>(
  "resumes/fetchResumes",
  async (_, { rejectWithValue }) => {
    try {
      const user = auth.currentUser;

      if (!user) {
        throw new Error("User not found");
      }

      const userId = user.uid;
      const resumesCollectionRef = collection(db, "Resumes");
      const userResumesQuery = query(
        resumesCollectionRef,
        where("userId", "==", userId)
      );
      const querySnapshot = await getDocs(userResumesQuery);

      return querySnapshot.docs.map((resume) => {
        return resume.data() as Resume;
      });
    } catch (error) {
      return rejectWithValue(`${error}: Failed to get resumes`);
    }
  }
);
