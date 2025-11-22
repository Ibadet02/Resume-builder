import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../redux/store";
import { renderHook, waitFor } from "@testing-library/react";
import useResume from "./useResume";
import { EditState, Resume } from "../redux/resume/resumeTypes";
import { fetchResumeById } from "../redux/resume/edit/actions/fetchResumeById";

jest.mock("react-redux", () => ({
  useDispatch: jest.fn(),
  useSelector: jest.fn(),
}));

jest.mock("../redux/resume/edit/actions/fetchResumeById", () => ({
  fetchResumeById: jest.fn((resumeId: string) => ({
    type: "resumes/fetchResumeById/pending",
    meta: { arg: resumeId },
  })),
}));

describe("useResume", () => {
  let dispatchMock: jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();

    dispatchMock = jest.fn();
    (useDispatch as unknown as jest.Mock).mockReturnValue(dispatchMock);
  });

  const mockUseSelector = (editState: Partial<EditState>) => {
    (useSelector as unknown as jest.Mock).mockImplementation(
      (callback: (state: RootState) => any) =>
        callback({
          resume: {
            edit: {
              activeResume: null,
              loading: false,
              error: null,
              ...editState,
            },
          },
        } as RootState)
    );
  };

  test("should dispatch fetchResumeById function if the resumeId is not undefined", async () => {
    const resumeId = "123";

    mockUseSelector({
      loading: false,
      activeResume: { userId: "user-id" } as Resume,
      error: null,
    });

    renderHook(() => useResume(resumeId));

    await waitFor(() => {
      expect(dispatchMock).toHaveBeenCalledWith(fetchResumeById(resumeId));
    });
  });

  test("should not dispatch fetchResumeById function if the resumeId is not undefined", async () => {
    const resumeId = undefined;

    mockUseSelector({
      error: "Error message",
      activeResume: null,
      loading: false,
    });

    renderHook(() => useResume(resumeId));

    await waitFor(() => {
      expect(dispatchMock).not.toHaveBeenCalledWith(fetchResumeById(""));
    });
  });

  test("shows the correct state data", async () => {
    const resumeId = "123";

    mockUseSelector({
      error: null,
      activeResume: { id: "123", userId: "321", name: "resume name" } as Resume,
      loading: false,
    });

    const { result } = renderHook(() => useResume(resumeId));

    await waitFor(() => {
      expect(result.current.activeResume).toEqual({
        id: "123",
        userId: "321",
        name: "resume name",
      });
      expect(result.current.error).toBe(null);
      expect(result.current.loading).toBe(false);
    });
  });
});
