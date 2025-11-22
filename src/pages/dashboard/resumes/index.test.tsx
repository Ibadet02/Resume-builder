import { useDispatch, useSelector } from "react-redux";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import ResumesPage from ".";
import { createResume } from "../../../redux/resume/list/actions/createResume";
import { fetchResumes } from "../../../redux/resume/list/actions/fetchResumes";
import { ThemeProvider } from "styled-components";
jest.mock("react-router-dom", () => ({
  useNavigate: jest.fn(),
}));

jest.mock("react-redux", () => ({
  useDispatch: jest.fn(() => jest.fn()),
  useSelector: jest.fn(),
}));

jest.mock("../../../redux/resume/list/actions/fetchResumes", () => ({
  fetchResumes: jest.fn(),
}));

jest.mock("../../../redux/resume/list/actions/createResume", () => {
  const actualCreateResume = jest.requireActual(
    "../../../redux/resume/list/actions/createResume"
  );
  return {
    ...actualCreateResume,
    createResume: jest.fn(),
  };
});

jest.mock("ldrs", () => ({
  ring2: {
    register: jest.fn(),
  },
}));

jest.mock("./ResumeCards", () => ({
  __esModule: true,
  default: jest.fn(() => <div data-testid="resume-cards">Resume Cards</div>),
}));

jest.mock("../../../animations/loading/ResumesLoading", ()=> ({
  __esModule: true,
  default: jest.fn(() => <div data-testid="resumes-loading">ResumesLoading</div>),
}))

const mockTheme = {
  colors: { body: "", ghost: "", grey: "" },
  transition: { theme: "" },
}

describe("ResumesPage", () => {
  const renderComponent = () => {
    render(<ThemeProvider theme={mockTheme}><ResumesPage /></ThemeProvider>);
  }
  it("should render the content of the ResumesPage when the resumes is available", () => {
    (useSelector as unknown as jest.Mock).mockReturnValue({
      resumes: [],
    });
    renderComponent();

    expect(screen.getByText(/Create a new resume/i)).toBeInTheDocument();
    expect(screen.getByTestId("resume-cards")).toBeInTheDocument();
  });

  it("should show the ResumesLoading component when the loading is true", () => {
    (useSelector as unknown as jest.Mock).mockReturnValue({
      loading: true,
    });
    renderComponent();

    expect(screen.getByTestId("resumes-loading")).toBeInTheDocument();
  });

  it("should show the error message when the error is available", () => {
    (useSelector as unknown as jest.Mock).mockReturnValue({
      error: "Error",
    });
    renderComponent();

    expect(screen.getByText(/Error Message/i)).toBeInTheDocument();
  });

  it("should dispatch the fetchResumes action on mount", () => {
    renderComponent();

    expect(fetchResumes).toHaveBeenCalled();
  });

  it("should dispatch the createResume action when the create resume button is clicked", async () => {
    const mockDispatch = jest.fn();
    (useDispatch as unknown as jest.Mock).mockReturnValue(mockDispatch);
    (useSelector as unknown as jest.Mock).mockReturnValue({
      resumes: [],
      loading: false,
      error: null,
    });

    (createResume as unknown as jest.Mock).mockReturnValue(
      Promise.resolve({
        type: "createResume/fulfilled",
        payload: { id: "123" },
      })
    );

    (createResume as any).fulfilled = {
      type: "createResume/fulfilled",
      match: jest.fn(
        (action: { type: string }) => action?.type === "createResume/fulfilled"
      ),
    };

    renderComponent();

    const createResumeButton = screen.getByText(/Create a new resume/i);
    fireEvent.click(createResumeButton);

    await waitFor(() => {
      expect(mockDispatch).toHaveBeenCalledWith(createResume());
      expect(createResume).toHaveBeenCalled();
    });
  });
});
