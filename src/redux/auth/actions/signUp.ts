import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "../../../firebase/config";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { SignupPayload, SignUpUser } from "../authTypes";

export const signUp = createAsyncThunk<SignUpUser, SignupPayload>(
  "auth/signUp",
  async (payload, { rejectWithValue }) => {
    try {
      const { email, password } = payload;
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      const user = userCredential.user;
      if (user) {
        await setDoc(doc(db, "Users", user.uid), {
          email,
          ...payload.additionalData,
        });
      }

      return {
        email: user.email!,
        uid: user.uid,
        ...payload.additionalData,
      };
    } catch (error) {
      return rejectWithValue((error as Error).message);
    }
  }
);
