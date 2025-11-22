import { configureStore } from "@reduxjs/toolkit";
import downloadReducer from "../downloadSlice";
import { downloadResume } from "./downloadResume";
import { DownloadState } from "../../resumeTypes";

jest.mock("html2pdf.js", () => ({
  __esModule: true,
  default: jest.fn(() => ({
    set: jest.fn().mockReturnThis(),
    from: jest.fn().mockReturnThis(),
    save: jest.fn().mockResolvedValue(undefined),
  })),
}));

describe("downloadResume", () => {
  let store: ReturnType<typeof configureStore>;
  const getState = () => {
    console.log(store.getState());
    return (store.getState() as { download: DownloadState }).download;
  };

  beforeEach(() => {
    jest.clearAllMocks();

    store = configureStore({
      reducer: {
        download: downloadReducer,
      },
    });
  });

  it("should dispatch fulfilled action when download succeeds", async () => {
    document.body.innerHTML = '<div id="resume-preview"></div>';
    await store.dispatch(downloadResume() as any);

    const state = getState();

    expect(state.loading).toBe(false);
    expect(state.error).toBeNull();
    expect(state.success).toBe(true);
  });

  it("should handle the loading while processing downloadResume", async () => {
    document.body.innerHTML = '<div id="resume-preview"></div>';
    const promise = store.dispatch(downloadResume() as any);

    expect(getState().loading).toBe(true);

    await promise;

    expect(getState().loading).toBe(false);
  });

  it("should dispatch rejected action when resume element is missing", async () => {
    document.body.innerHTML = "";
    await store.dispatch(downloadResume() as any);

    const state = getState();

    expect(state.error).toBe("Resume element not found!");
    expect(state.loading).toBe(false);
    expect(state.success).toBe(false);
  });
});
