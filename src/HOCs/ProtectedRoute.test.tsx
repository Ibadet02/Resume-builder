import { render, screen } from "@testing-library/react";
import ProtectedRoute from "./ProtectedRoute";
import useAuth from "../hooks/useAuth";
import { MemoryRouter } from "react-router-dom";

jest.mock("../hooks/useAuth");

describe("ProtectedRoute", () => {
  const renderComponent = () =>
    render(
      <MemoryRouter>
        <ProtectedRoute>
          <div>Protected content</div>
        </ProtectedRoute>
      </MemoryRouter>
    );

  it("should render a loading message when loading is true", () => {
    (useAuth as jest.Mock).mockReturnValue({
      loading: true,
      isAuthenticated: false,
    });

    renderComponent();

    expect(screen.getByText("Loading...")).toBeInTheDocument();
  });

  it("should render the children when loading is false and isAuthenticated is true", () => {
    (useAuth as jest.Mock).mockReturnValue({
      loading: false,
      isAuthenticated: true,
    });

    renderComponent();

    expect(screen.getByText("Protected content")).toBeInTheDocument();
  });

  it("should navigate to /auth/sign-in when the user is not authenticated", () => {
    (useAuth as jest.Mock).mockReturnValue({
      loading: false,
      isAuthenticated: false,
    });

    renderComponent();

    expect(screen.queryByText("Protected content")).not.toBeInTheDocument();
  });
});
