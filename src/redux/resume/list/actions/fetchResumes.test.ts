import { collection, getDocs, query, where } from "firebase/firestore";
import { configureStore } from "@reduxjs/toolkit";
import { ListState } from "../../resumeTypes";
import listReducer from "../listSlice";
import { fetchResumes } from "./fetchResumes";

jest.mock("firebase/firestore", () => ({
  collection: jest.fn(() => ({
    id: "123",
  })),
  query: jest.fn(),
  where: jest.fn(),
  getDocs: jest.fn(),
}));

jest.mock("../../../../firebase/config", () => ({
  auth: {
    currentUser: {
      uid: "uid_123",
    },
  },
  db: {},
}));

describe("fetchResumes", () => {
  let store: ReturnType<typeof configureStore>;

  const getState = () => (store.getState() as { list: ListState }).list;

  beforeEach(() => {
    jest.clearAllMocks();

    store = configureStore({
      reducer: {
        list: listReducer,
      },
    });
  });

  it("should fetch resumes successfully", async () => {
    const mockResumes = [
      { id: "resume1", userId: "uid_123", name: "Resume 1" },
      { id: "resume2", userId: "uid_123", name: "Resume 2" },
    ];
    (getDocs as jest.Mock).mockResolvedValueOnce({
      docs: mockResumes.map((resume) => ({
        data: () => resume,
      })),
    });

    await store.dispatch(fetchResumes() as any);

    const state = getState();

    expect(collection).toHaveBeenCalledWith(expect.anything(), "Resumes");
    expect(query).toHaveBeenCalledWith(
      expect.anything(),
      where("userId", "==", "user_123")
    );
    expect(where).toHaveBeenCalledWith("userId", "==", "user_123");
    expect(state.list).toEqual(mockResumes);
    expect(state.loading).toBe(false);
    expect(state.error).toBeNull();
  });

  it("should handle error", async () => {
    jest.mock("../../../../firebase/config", () => ({
      auth: {
        currentUser: null,
      },
    }));

    await store.dispatch(fetchResumes() as any);
  });
});
