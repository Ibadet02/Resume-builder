import { render, screen } from "@testing-library/react";
import { useSelector, useDispatch } from "react-redux";
import Dashboard from ".";
import { fetchResumes } from "../../redux/resume/list/actions/fetchResumes";
jest.mock("react-redux", () => ({
  useDispatch: jest.fn(() => jest.fn()),
  useSelector: jest.fn(),
}));

jest.mock("./resumes/ResumeCards", () => ({
  __esModule: true,
  default: jest.fn(() => <div data-testid="resume-cards">Resume Cards</div>),
}));

jest.mock("ldrs", () => ({
  ring2: {
    register: jest.fn(),
  },
}));

jest.mock("../../animations/loading/ResumesLoading", () => ({
  __esModule: true,
  default: jest.fn(() => <div data-testid="resumes-loading">ResumesLoading</div>),
}));

jest.mock("../../redux/resume/list/actions/fetchResumes", () => ({
  fetchResumes: jest.fn(() => jest.fn()),
}));

describe("Dashboard", () => {
  it("should render the content of the Dashboard when the resumes is available", () => {
    (useSelector as unknown as jest.Mock).mockReturnValue({
      resumes: [],
    });

    render(<Dashboard />);

    expect(screen.getByTestId("resume-cards")).toBeInTheDocument();
  });

  it("should show the ResumesLoading component when the loading is true", () => {
    (useSelector as unknown as jest.Mock).mockReturnValue({
      loading: true,
    });

    render(<Dashboard />);

    expect(screen.getByTestId("resumes-loading")).toBeInTheDocument();
  });

  it("should show the error message when the error is available", () => {
    (useSelector as unknown as jest.Mock).mockReturnValue({
      error: "Error Message",
    });

    render(<Dashboard />);

    expect(
      screen.getByText("Error Message: Error Message")
    ).toBeInTheDocument();
  });

  it("should call the fetchResumes action when the component is mounted", () => {
    const mockDispatch = jest.fn();
    (useDispatch as unknown as jest.Mock).mockReturnValue(mockDispatch);
    (useSelector as unknown as jest.Mock).mockReturnValue({
      resumes: [],
    });

    (fetchResumes as unknown as jest.Mock).mockReturnValue(
      Promise.resolve({
        type: "fetchResumes/fulfilled",
        payload: { id: "123" },
      })
    );

    render(<Dashboard />);

    expect(mockDispatch).toHaveBeenCalledWith(fetchResumes());
  });
});
