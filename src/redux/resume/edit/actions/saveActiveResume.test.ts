import { configureStore } from "@reduxjs/toolkit";
import editReducer from "../editSlice";
import { saveActiveResume } from "./saveActiveResume";
import { INITIAL_RESUME_STATE } from "../../../../constants/INITIAL_RESUME_STATE";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "../../../../firebase/config";
import { EditState } from "../../resumeTypes";

jest.mock("firebase/firestore", () => ({
  doc: jest.fn(() => ({ id: "resume_123" })),
  updateDoc: jest.fn(() => Promise.resolve()),
}));

jest.mock("../../../../firebase/config", () => ({
  db: {},
}));

const createTestStore = (initialState?: Partial<EditState>) =>
  configureStore({
    reducer: {
      edit: editReducer,
    },
    preloadedState: {
      edit: {
        activeResume: null,
        loading: false,
        error: null,
        ...initialState,
      } as EditState,
    },
  });

describe("saveActiveResume", () => {
  let store: ReturnType<typeof createTestStore>;

  const getState = () => {
    return store.getState().edit;
  };

  beforeEach(() => {
    store = createTestStore();

    jest.clearAllMocks();
  });

  it("should save the resume successfully when activeResume is available", async () => {
    store = createTestStore({ activeResume: { id: "resume_id-123" } } as any);
    await store.dispatch(saveActiveResume() as any);

    const state = getState();

    // console.log(state);

    expect(state.error).toBe(null);
    expect(state.activeResume).not.toBeNull();
    expect(state.loading).toBe(false);
  });

  it("should give an error when activeResume is null", async () => {
    store = createTestStore();
    await store.dispatch(saveActiveResume() as any);

    const state = getState();

    expect(state.activeResume).toBeNull();
    expect(state.loading).toBe(false);
    expect(state.error).toContain("No active resume to save");
  });

  it("should call doc and updateDoc with correct parameters", async () => {
    store = createTestStore({
      activeResume: { id: "resume_id-123", resumeState: INITIAL_RESUME_STATE },
    } as any);

    await store.dispatch(saveActiveResume() as any);

    const state = getState();

    expect(doc).toHaveBeenCalledWith(db, "Resumes", state.activeResume?.id);
    expect(updateDoc).toHaveBeenCalledWith(expect.anything(), {
      resumeState: state.activeResume?.resumeState,
    });
  });

  it("should handle errors from Firebase", async () => {
    const custom_error = "update failed";
    (updateDoc as jest.Mock).mockRejectedValue(new Error(custom_error));
    store = createTestStore({ activeResume: { id: "resume_id-123" } } as any);

    const { type, payload } = await store.dispatch(saveActiveResume() as any);

    expect(type).toBe("resumes/saveActiveResume/rejected");
    expect(payload).toBe(custom_error);
  });

  it("should handle the loading while processing saveActiveResume", async () => {
    store = createTestStore({ activeResume: { id: "resume-id" } } as any);
    const promise = store.dispatch(saveActiveResume() as any);

    const state = getState();

    expect(state.loading).toBe(true);

    await promise;

    const finalState = getState();

    expect(finalState.loading).toBe(false);
  });
});
