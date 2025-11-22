import { useParams } from "react-router-dom";
import useResume from "../../../../../hooks/useResume";
import { render, screen } from "@testing-library/react";
import EditResumePage from ".";

jest.mock("react-router-dom", () => ({
  useParams: jest.fn(),
}));

jest.mock("../../../../../hooks/useResume", () => jest.fn());

jest.mock("./layout/navbar", () =>
  jest.fn(() => <div data-testid="navbar">Navbar</div>)
);
jest.mock("./EditResumeForm", () =>
  jest.fn(() => <div data-testid="edit-resume-form">EditResumeForm</div>)
);
jest.mock("./PreviewResume", () =>
  jest.fn(() => <div data-testid="preview-resume">PreviewResume</div>)
);

describe("EditResumePage", () => {
  beforeEach(() => {
    jest.clearAllMocks();

    (useParams as jest.Mock).mockReturnValue({ resumeId: "1" });
  });

  it("should render the layout loading div if loading is true", () => {
    (useResume as jest.Mock).mockReturnValue({
      loading: true,
    });

    render(<EditResumePage />);

    expect(screen.getByText("Layout Loading...")).toBeInTheDocument();
  });
  it("should render the error div if error is truthy", () => {
    (useResume as jest.Mock).mockReturnValue({
      error: "Error happened",
    });

    render(<EditResumePage />);

    expect(screen.getByText("Error: Error happened")).toBeInTheDocument();
  });
  it("should render the no resume found div if activeResume is null", () => {
    (useResume as jest.Mock).mockReturnValue({
      activeResume: null,
    });

    render(<EditResumePage />);

    expect(screen.getByText("No resume found")).toBeInTheDocument();
  });
  it("should render the Navbar if activeResume.resumeState.styles is available", () => {
    (useResume as jest.Mock).mockReturnValue({
      activeResume: {
        resumeState: {
          styles: {},
        },
      },
    });

    render(<EditResumePage />);

    expect(screen.getByTestId("navbar")).toBeInTheDocument();
  });

  it("should render the EditResumeForm if activeResume and handleSave are available", () => {
    (useResume as jest.Mock).mockReturnValue({
      activeResume: {
        resumeState: {
          styles: {},
        },
      },
      handleSave: jest.fn(),
    });

    render(<EditResumePage />);

    expect(screen.getByTestId("edit-resume-form")).toBeInTheDocument();
  });

  it("should render the PreviewResume if activeResume is available", () => {
    (useResume as jest.Mock).mockReturnValue({
      activeResume: {
        resumeState: {
          styles: {},
        },
      },
    });

    render(<EditResumePage />);

    expect(screen.getByTestId("preview-resume")).toBeInTheDocument();
  });
});
