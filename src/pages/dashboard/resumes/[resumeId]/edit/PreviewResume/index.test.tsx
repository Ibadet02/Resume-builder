import { render, screen } from "@testing-library/react";
import PreviewResume from ".";
import { Resume } from "../../../../../../redux/resume/resumeTypes";

jest.mock("./resume-templates/american", () =>
  jest.fn(() => <div data-testid="american-template" />)
);

jest.mock("./resume-templates/modern", () =>
  jest.fn(() => <div data-testid="modern-template" />)
);

describe("PreviewResume", () => {
  it("should display the AmericanTemplate if the active resume's template is American", () => {
    const mockActiveResume = {
      resumeState: {
        styles: {
          template: "American",
        },
      },
    };

    render(<PreviewResume activeResume={mockActiveResume as Resume} />);

    expect(screen.getByTestId("american-template")).toBeInTheDocument();
  });

  it("should display the ModernTemplate if the active resume's template is Modern", () => {
    const mockActiveResume = {
      resumeState: {
        styles: {
          template: "Modern",
        },
      },
    };

    render(<PreviewResume activeResume={mockActiveResume as Resume} />);

    expect(screen.getByTestId("modern-template")).toBeInTheDocument();
  });

  it("should display the American template if the active resume's template is not American or Modern", () => {
    const mockActiveResume = {
      resumeState: {
        styles: {
          template: "Other",
        },
      },
    };

    render(<PreviewResume activeResume={mockActiveResume as Resume} />);

    expect(screen.getByTestId("american-template")).toBeInTheDocument();
  });
});
