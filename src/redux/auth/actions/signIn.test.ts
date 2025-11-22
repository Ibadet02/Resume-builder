import { signInWithEmailAndPassword } from "firebase/auth";
import { AuthState, SigninPayload } from "../authTypes";
import { signIn } from "./signIn";
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../authSlice";

jest.mock("firebase/auth", () => ({
  signInWithEmailAndPassword: jest.fn(),
  getAuth: jest.fn(),
}));

describe("signIn", () => {
  let store: ReturnType<typeof configureStore>;

  const payload: SigninPayload = {
    email: "test@example.com",
    password: "password123",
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

  it("should successfully signIn if signInWithEmailAndPassword resolves", async () => {
    const mockUser = { email: "test@example.com", uid: "123456" };

    (signInWithEmailAndPassword as jest.Mock).mockResolvedValue({
      user: mockUser,
    });

    await store.dispatch(signIn(payload) as any);

    const state = getState();

    expect(state.user).toEqual(mockUser);
    expect(state.error).toBeNull();
  });

  it("should fail signIn if signInWithEmailAndPassword rejects", async () => {
    (signInWithEmailAndPassword as jest.Mock).mockRejectedValue(
      new Error("Error")
    );

    await store.dispatch(signIn(payload) as any);

    const state = getState();

    expect(state.user).toBeNull();
    expect(state.error).toBe("Rejected");
  });

  it("should set loading to true while processing signIn", async () => {
    const promise = store.dispatch(signIn(payload) as any);

    const state = getState();

    expect(state.loading).toBe(true);

    await promise;

    const finalState = getState();

    expect(finalState.loading).toBe(false);
  });
});
