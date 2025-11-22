import { getDoc } from "firebase/firestore";
import { configureStore } from "@reduxjs/toolkit";
import editReducer from "../editSlice";
import { fetchResumeById } from "./fetchResumeById";
import { EditState, Resume } from "../../resumeTypes";
import { INITIAL_RESUME_STATE } from "../../../../constants/INITIAL_RESUME_STATE";

jest.mock("firebase/firestore", () => ({
  doc: jest.fn(),
  getDoc: jest.fn(),
}));

jest.mock("../../../../firebase/config", () => ({
  db: {},
}));

describe("fetchResumeById", () => {
  let store: ReturnType<typeof configureStore>;

  const resumeMock: Resume = {
    id: "resume123",
    name: "Untitled",
    resumeState: INITIAL_RESUME_STATE,
    userId: "user_id",
  };

  const getState = () => (store.getState() as { edit: EditState }).edit;

  beforeEach(() => {
    jest.clearAllMocks();

    store = configureStore({
      reducer: {
        edit: editReducer,
      },
    });
  });

  it("should successfully fetch a resume", async () => {
    const resumeId = "resume123";

    (getDoc as jest.Mock).mockResolvedValue({
      exists: () => true,
      data: () => ({
        id: resumeId,
        name: "Untitled",
        resumeState: INITIAL_RESUME_STATE,
        userId: "user_id",
      }),
    });

    await store.dispatch(fetchResumeById(resumeId) as any);

    const state = getState();

    expect(state.activeResume).toEqual(resumeMock);
    expect(state.loading).toBe(false);
    expect(state.error).toBeNull();
  });

  it("should handle error if docSnap.exists() is falsy", async () => {
    const resumeId = "resume123";

    (getDoc as jest.Mock).mockRejectedValue(new Error("Error message"));

    await store.dispatch(fetchResumeById(resumeId) as any);

    const state = getState();

    expect(state.activeResume).toBeNull();
    expect(state.loading).toBe(false);
    expect(state.error).toBe("Error message");
  });

  it("should set loading to true while processing fetchResumeById", async () => {
    const resumeId = "resume123";
    const promise = store.dispatch(fetchResumeById(resumeId) as any);

    const state = getState();

    expect(state.loading).toBe(true);

    await promise;

    const finalState = getState();

    expect(finalState.loading).toBe(false);
  });
});
