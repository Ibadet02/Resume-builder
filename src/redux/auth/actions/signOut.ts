import { createAsyncThunk } from "@reduxjs/toolkit";
import { auth } from "../../../firebase/config";
import { signOut as firebaseSignOut } from "firebase/auth";

export const signOut = createAsyncThunk(
  "auth/signOut",
  async (_, { rejectWithValue }) => {
    try {
      await firebaseSignOut(auth);
    } catch (error) {
      return rejectWithValue((error as Error).message);
    }
  }
);
