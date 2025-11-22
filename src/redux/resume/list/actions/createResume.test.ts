import { configureStore } from "@reduxjs/toolkit";
import listReducer from "../listSlice";
import { createResume } from "./createResume";
import { collection, doc, setDoc } from "firebase/firestore";
import { INITIAL_RESUME_STATE } from "../../../../constants/INITIAL_RESUME_STATE";
import { ListState } from "../../resumeTypes";

jest.mock("firebase/firestore", () => ({
  collection: jest.fn(() => {}),
  doc: jest.fn(() => ({ id: "docId" })),
  setDoc: jest.fn(() => Promise.resolve()),
}));

jest.mock("../../../../firebase/config", () => ({
  auth: {
    currentUser: { uid: "uid_123" },
  },
  db: {},
}));

describe("createResume", () => {
  let store: ReturnType<typeof configureStore>;

  const resumeMock = {
    id: "docId",
    userId: "uid_123",
    name: "Untitled",
    resumeState: INITIAL_RESUME_STATE,
  };

  const getState = () => (store.getState() as { list: ListState }).list;

  beforeEach(() => {
    jest.clearAllMocks();

    store = configureStore({
      reducer: {
        list: listReducer,
      },
    });
  });

  it("should successfully create a resume", async () => {
    await store.dispatch(createResume() as any);

    const state = getState();

    expect(collection).toHaveBeenCalledWith(expect.anything(), "Resumes");
    expect(doc).toHaveBeenCalledWith(collection(expect.anything(), "Resumes"));
    expect(setDoc).toHaveBeenCalledWith({ id: resumeMock.id }, resumeMock);

    expect(state.list[0]).toEqual(resumeMock);
    expect(state.loading).toBe(false);
    expect(state.error).toBeNull();
  });

  it("should handle errors if setDoc fails", async () => {
    (setDoc as jest.Mock).mockRejectedValueOnce(new Error("Error happened"));

    await store.dispatch(createResume() as any);

    const state = getState();

    expect(state.error).not.toBeNull();
    expect(state.list.length).toBe(0);
    expect(state.loading).toBe(false);
  });

  it("should set loading to true while processing createResume", async () => {
    const dispatch = store.dispatch(createResume() as any);

    const state = getState();

    expect(state.loading).toBe(true);
    expect(state.list.length).toBe(0);
    expect(state.error).toBeNull();

    await dispatch;

    const finalState = getState();

    expect(finalState.loading).toBe(false);
    expect(finalState.list.length).toBe(1);
    expect(finalState.error).toBeNull();
  });
});
