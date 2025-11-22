import { renderHook, waitFor } from "@testing-library/react";
import useAuth from "./useAuth";
import { onAuthStateChanged } from "firebase/auth";

jest.mock("firebase/auth", () => ({
  onAuthStateChanged: jest.fn(),
}));

jest.mock("../firebase/config", () => ({
  auth: {},
}));

describe("useAuth", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  test("should set loading to true initially", async () => {
    (onAuthStateChanged as unknown as jest.Mock).mockReturnValue(jest.fn);

    const { result } = renderHook(useAuth);

    await waitFor(() => {
      expect(result.current.loading).toBe(true);
      expect(result.current.isAuthenticated).toBe(false);
    });
  });

  test("should set isAuthenticated to true when the user is logged in", async () => {
    (onAuthStateChanged as unknown as jest.Mock).mockImplementation(
      (_, callback) => {
        callback({ uid: "123" });

        return jest.fn();
      }
    );

    const { result } = renderHook(useAuth);

    await waitFor(() => {
      expect(result.current.isAuthenticated).toBe(true);
      expect(result.current.loading).toBe(false);
    });
  });

  test("should set isAuthenticated to false when the user is logged out", async () => {
    (onAuthStateChanged as unknown as jest.Mock).mockImplementation(
      (_, callback) => {
        callback(null);

        return jest.fn();
      }
    );

    const { result } = renderHook(useAuth);

    await waitFor(() => {
      expect(result.current.isAuthenticated).toBe(false);
      expect(result.current.loading).toBe(false);
    });
  });
});
