import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import SignUpPage from ".";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../../redux/store";
import { SignupPayload } from "../../../redux/auth/authTypes";
import { signUp } from "../../../redux/auth/actions/signUp";

// Mock the necessary hooks
jest.mock("react-redux", () => ({
  useDispatch: jest.fn(),
  useSelector: jest.fn(),
}));

jest.mock("../../../redux/auth/actions/signUp", () => ({
  signUp: jest.fn((payload: SignupPayload) => ({
    type: "auth/signUp/pending",
    meta: { arg: payload },
  })),
}));

describe("SignUpPage", () => {
  let dispatchMock: jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();

    // Mock the dispatch function
    dispatchMock = jest.fn();
    (useDispatch as unknown as jest.Mock).mockReturnValue(dispatchMock);
  });

  const mockUseSelector = (state: Partial<RootState["auth"]>) => {
    (useSelector as unknown as jest.Mock).mockImplementation(
      (callback: (state: RootState) => any) =>
        callback({
          auth: { user: null, loading: false, error: null, ...state },
        } as RootState)
    );
  };

  it("renders form and submits sign-up action", async () => {
    mockUseSelector({ loading: false, error: null });

    render(
      <MemoryRouter>
        <SignUpPage />
      </MemoryRouter>
    );

    // Check form elements
    expect(screen.getByLabelText(/First Name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Last Name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Password/i)).toBeInTheDocument();

    // Fill out the form
    fireEvent.change(screen.getByLabelText(/First Name/i), {
      target: { value: "John" },
    });
    fireEvent.change(screen.getByLabelText(/Last Name/i), {
      target: { value: "Doe" },
    });
    fireEvent.change(screen.getByLabelText(/Email/i), {
      target: { value: "test@example.com" },
    });
    fireEvent.change(screen.getByLabelText(/Password/i), {
      target: { value: "password123" },
    });

    // Submit form
    await waitFor(() => {
      fireEvent.submit(screen.getByRole("form"));
    });

    // Verify dispatch is called with the correct action payload
    expect(dispatchMock).toHaveBeenCalledWith(
      signUp({
        email: "test@example.com",
        password: "password123",
        additionalData: { firstName: "John", lastName: "Doe" },
      })
    );
  });

  it("disables submit button when loading is true", () => {
    mockUseSelector({ loading: true });

    render(
      <MemoryRouter>
        <SignUpPage />
      </MemoryRouter>
    );

    const submitButton = screen.getByText(/Sign Up/i);
    expect(submitButton).toBeDisabled();
  });

  it("displays error message when error is truthy", () => {
    mockUseSelector({ error: "Error message" });

    render(
      <MemoryRouter>
        <SignUpPage />
      </MemoryRouter>
    );

    expect(screen.getByText(/Error message/i)).toBeInTheDocument();
  });
});
