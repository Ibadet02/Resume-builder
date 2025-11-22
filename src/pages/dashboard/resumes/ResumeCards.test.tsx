import { render, screen } from "@testing-library/react";
import ResumeCards from "./ResumeCards";
import { Resume } from "../../../redux/resume/resumeTypes";

jest.mock("react-placeholder-loading", () => ({
  __esModule: true,
  default: jest.fn(() => (
    <div data-testid="placeholder-loading">Placeholder Loading</div>
  )),
}));


jest.mock("./ResumeCard", () => ({
    __esModule: true,
    default: jest.fn(() => (
      <div data-testid="resume-card">Resume Card</div>
    )),
  }));



describe("ResumeCards", () => {
  it("should render the ResumeCards correctly when at least a resume is available", () => {
    const mockResumes = [
      {
        name: "Resume 1",
      } as Resume,
    ];

    render(<ResumeCards resumes={mockResumes} isResumesLoading={false} />);

    expect(screen.getByTestId("resume-card")).toBeInTheDocument();
  });

  it("should render the PlaceholderLoading correctly when resumes are loading", () => {
    const mockResumes = [
      {
        name: "Resume 1",
      } as Resume,
    ];

    render(<ResumeCards resumes={mockResumes} isResumesLoading />);

    expect(screen.getByTestId("placeholder-loading")).toBeInTheDocument();
  });

  it("should render the 'No resume' message correctly when no resume is available", () => {
    const mockResumes: Resume[] = [];

    render(<ResumeCards resumes={mockResumes} isResumesLoading={false} />);

    expect(screen.getByText("There is no resume created by you")).toBeInTheDocument();
  });
});
