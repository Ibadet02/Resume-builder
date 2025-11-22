import { configureStore } from "@reduxjs/toolkit";
import { signOut as firebaseSignOut } from "firebase/auth";
import authReducer from "../authSlice";
import { signOut } from "./signOut";
import { AuthState } from "../authTypes";

jest.mock("firebase/auth", () => ({
  signOut: jest.fn(),
  getAuth: jest.fn(),
}));

describe("signOut", () => {
  let store: ReturnType<typeof configureStore>;

  const initialState: AuthState = {
    user: { email: "jondoe@gmail.com", uid: "123" },
    loading: false,
    error: null,
  };

  const getState = () => (store.getState() as any).auth as AuthState;

  beforeEach(() => {
    jest.clearAllMocks();

    store = configureStore({
      reducer: {
        auth: authReducer,
      },
      preloadedState: {
        auth: initialState,
      },
    });
  });

  it("should successfully signOut if firebaseSignOut resolves", async () => {
    (firebaseSignOut as jest.Mock).mockResolvedValue(undefined);

    await store.dispatch(signOut() as any);

    const state = getState()

    expect(state.user).toBeNull();
    expect(state.error).toBeNull();
    expect(state.loading).toBe(false);
  });

  it("should fail signOut if firebaseSignOut rejects", async () => {
    (firebaseSignOut as jest.Mock).mockRejectedValue(new Error("Error"));

    await store.dispatch(signOut() as any);

    const state = getState()

    expect(state.user).toEqual(initialState.user);
    expect(state.error).toBe("Rejected");
    expect(state.loading).toBe(false);
  });

  it("should set loading to true while processing signOut", async () => {
    const promise = store.dispatch(signOut() as any);

    const state = getState()

    expect(state.loading).toBe(true);

    await promise;

    const finalState = getState()

    expect(finalState.loading).toBe(false);
  });
});
