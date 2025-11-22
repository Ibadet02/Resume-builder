import { configureStore } from "@reduxjs/toolkit";
import { createUserWithEmailAndPassword } from "firebase/auth";
import authReducer from "../authSlice";
import { signUp } from "./signUp";
import { AuthState, SignupPayload } from "../authTypes";
import { doc, getFirestore, setDoc } from "firebase/firestore";


jest.mock("firebase/auth", () => ({
  createUserWithEmailAndPassword: jest.fn(),
  getAuth: jest.fn(),
}));

jest.mock("firebase/firestore", () => ({
  setDoc: jest.fn(),
  doc: jest.fn(),
  getFirestore: jest.fn(),
}));



describe("signUp", () => {
  let store: ReturnType<typeof configureStore>;

  const payload: SignupPayload = {
    email: "john@gmail.com",
    password: "password123",
    additionalData: {
      firstName: "John",
      lastName: "Doe",
    },
  };

  const getState = () => (store.getState() as any).auth as AuthState;

  beforeEach(() => {
    jest.clearAllMocks();

    store = configureStore({
      reducer: {
        auth: authReducer,
      },
    });
  });

  it("should successfully signUp if createUserWithEmailAndPassword resolves", async () => {
    const mockUser = {
      email: payload.email,
      password: payload.password,
      uid: "uid123",
    };

    (createUserWithEmailAndPassword as jest.Mock).mockResolvedValue({
      user: mockUser,
    });

    await store.dispatch(signUp(payload) as any);

    const state = getState();

    const mockDb = getFirestore(expect.anything());

    expect(setDoc).toHaveBeenCalledWith(doc(expect.anything()), {
      email: mockUser.email,
      ...payload.additionalData,
    });
    expect(doc).toHaveBeenCalledWith(mockDb, "Users", mockUser.uid);
    expect(state.user).toEqual({
      email: mockUser.email,
      uid: mockUser.uid,
      ...payload.additionalData,
    });
    expect(state.error).toBeNull();
    expect(state.loading).toBe(false);
  });

  it("should fail signUp if createUserWithEmailAndPassword rejects", async () => {
    (createUserWithEmailAndPassword as jest.Mock).mockRejectedValue(
      new Error("Error")
    );

    await store.dispatch(signUp(payload) as any);

    const state = getState();

    expect(state.user).toBeNull();
    expect(state.error).toBe("Rejected");
    expect(state.loading).toBe(false);
  });

  it("should set loading to true while processing signUp", async () => {
    const promise = store.dispatch(signUp(payload) as any);

    const state = getState();

    expect(state.loading).toBe(true);

    await promise;

    const finalState = getState();

    expect(finalState.loading).toBe(false);
  });
});
