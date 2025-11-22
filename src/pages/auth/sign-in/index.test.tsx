import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../../../redux/store";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import SignInPage from ".";
import { SigninPayload } from "../../../redux/auth/authTypes";
import { signIn } from "../../../redux/auth/actions/signIn";

jest.mock("react-redux", () => ({
  useSelector: jest.fn(),
  useDispatch: jest.fn(),
}));

jest.mock("../../../redux/auth/actions/signIn", () => ({
  signIn: jest.fn((payload: SigninPayload) => ({
    type: "auth/signIn/pending",
    meta: { arg: payload },
  })),
}));

describe("SignInPage", () => {
  let dispatchMock: jest.Mock;

  const renderComponent = () =>
    render(
      <MemoryRouter>
        <SignInPage />
      </MemoryRouter>
    );

  beforeEach(() => {
    jest.clearAllMocks();

    dispatchMock = jest.fn();
    (useDispatch as unknown as jest.Mock).mockReturnValue(dispatchMock);
  });

  const mockUseSelector = (state: Partial<RootState["auth"]>) => {
    (useSelector as unknown as jest.Mock).mockImplementation((callback) =>
      callback({
        auth: {
          laoding: false,
          error: null,
          user: null,
          ...state,
        },
      })
    );
  };

  it("renders form and submits signIn action", async () => {
    mockUseSelector({ loading: false, error: null });

    renderComponent();

    // const submitButton = screen.getByText(/Sign In/i);

    expect(screen.getByLabelText(/Email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Password/i)).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Email/i), {
      target: { value: "john@gmail.com" },
    });
    fireEvent.change(screen.getByLabelText(/Password/i), {
      target: { value: "password123" },
    });

    await waitFor(() => {
      fireEvent.submit(screen.getByRole("form"));
    });

    expect(dispatchMock).toHaveBeenCalledWith(
      signIn({
        email: "john@gmail.com",
        password: "password123",
      })
    );
  });

  it("disables submit button when loading is true", () => {
    mockUseSelector({ loading: true });

    renderComponent();

    const submitButton = screen.getByText(/Sign In/i);
    expect(submitButton).toBeDisabled();
  });

  it("displays error message when error is truthy", () => {
    mockUseSelector({ error: "Error message" });

    renderComponent();

    expect(screen.getByText(/Error message/i)).toBeInTheDocument();
  });
});
