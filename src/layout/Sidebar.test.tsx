import { render, screen } from "@testing-library/react";
import { useSelector, useDispatch } from "react-redux";
import Sidebar from "./Sidebar";
import { MemoryRouter } from "react-router-dom";
import { signOut } from "../redux/auth/actions/signOut";
import { ThemeProvider } from "styled-components";

jest.mock("react-redux", () => ({
  useSelector: jest.fn(),
  useDispatch: jest.fn(() => jest.fn()),
}));

jest.mock("../redux/auth/actions/signOut", () => ({
  signOut: jest.fn(),
}));

const mockTheme = {
  colors: { body: "", ghost: "", grey: "" },
  transition: { theme: "" },
};

describe("Sidebar", () => {
  const renderComponent = () => {
    render(
      <ThemeProvider theme={mockTheme}>
        <MemoryRouter>
          <Sidebar />
        </MemoryRouter>
      </ThemeProvider>
    );
  };

  it("should render the Sidebar component when loading is false and error is falsy", () => {
    (useSelector as unknown as jest.Mock).mockReturnValue({
      loading: false,
      error: null,
    });

    renderComponent();

    expect(screen.getByText("Home")).toBeInTheDocument();
  });

  it("should render 'Loading' when loading is true", () => {
    (useSelector as unknown as jest.Mock).mockReturnValue({
      loading: true,
      error: null,
    });

    renderComponent();

    expect(screen.getByText("Loading")).toBeInTheDocument();
  });

  it("should render 'Error Message' when error is truthy", () => {
    (useSelector as unknown as jest.Mock).mockReturnValue({
      loading: false,
      error: "Error Message",
    });

    renderComponent();

    expect(screen.getByText("Error Message")).toBeInTheDocument();
  });

  it("should call signOut when the Sign Out button is clicked", () => {
    const mockDispatch = jest.fn();
    (useDispatch as unknown as jest.Mock).mockReturnValue(mockDispatch);
    (useSelector as unknown as jest.Mock).mockReturnValue({
      loading: false,
      error: null,
    });

    renderComponent();

    screen.getByText("Sign Out").click();

    expect(signOut).toHaveBeenCalled();
    expect(mockDispatch).toHaveBeenCalledWith(signOut());
  });
});
