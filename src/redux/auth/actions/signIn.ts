import { createAsyncThunk } from "@reduxjs/toolkit";
import { signInWithEmailAndPassword } from "firebase/auth";
import { SigninPayload, SigninUser } from "../authTypes";
import { auth } from "../../../firebase/config";

export const signIn = createAsyncThunk<SigninUser, SigninPayload>(
  "auth/signIn",
  async (payload, { rejectWithValue }) => {
    try {
      const { email, password } = payload;
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );
      const user = userCredential.user;

      return {
        email: user.email!,
        uid: user.uid,
      };
    } catch (error) {
      return rejectWithValue((error as Error).message);
    }
  }
);
