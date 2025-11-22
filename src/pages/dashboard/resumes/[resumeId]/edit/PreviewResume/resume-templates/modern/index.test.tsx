import { render, screen } from "@testing-library/react";
import ModernTemplate from ".";
import { INITIAL_RESUME_STATE } from "../../../../../../../../constants/INITIAL_RESUME_STATE";
import checkIfAnyPropertyExists from "../../utils/checkIfAnyPropertyExists";

jest.mock("./sections/PersonalDetails", () =>
  jest.fn(() => (
    <div data-testid="modern-personal-details">Personal Details</div>
  ))
);

jest.mock("./sections/Institution", () =>
  jest.fn(() => <div data-testid="modern-institution">Institution</div>)
);

jest.mock("./sections/Skills", () =>
  jest.fn(() => <div data-testid="modern-skills">Skills</div>)
);

jest.mock("./sections/Languages", () =>
  jest.fn(() => <div data-testid="modern-languages">Languages</div>)
);

jest.mock("../../utils/checkIfAnyPropertyExists", () => jest.fn());

describe("ModernTemplate", () => {
  beforeEach(() => {
    (checkIfAnyPropertyExists as jest.Mock).mockReturnValue(true);
  });

  const renderComponent = () => {
    render(<ModernTemplate resumeState={INITIAL_RESUME_STATE} />);
  };

  it("should render the ModernTemplate component", () => {
    renderComponent();

    expect(screen.getByTestId("modern-template")).toBeInTheDocument();
  });

  it("should render the ModernPersonalDetails component", () => {
    renderComponent();

    expect(screen.getByTestId("modern-personal-details")).toBeInTheDocument();
  });

  it("should render the Institution components", () => {
    renderComponent();

    const institutionComponents = screen.getAllByTestId("modern-institution");
    expect(institutionComponents).toHaveLength(2);
  });

  it("should render the ModernSkills component", () => {
    renderComponent();

    expect(screen.getByTestId("modern-skills")).toBeInTheDocument();
  });

  it("should render the ModernLanguages component", () => {
    renderComponent();

    expect(screen.getByTestId("modern-languages")).toBeInTheDocument();
  });

  it("should not render the ModernInstitution components when checkIfAnyPropertyExists returns false", () => {
    (checkIfAnyPropertyExists as jest.Mock).mockReturnValue(false);

    renderComponent();

    const institutionComponents = screen.queryAllByTestId("modern-institution");
    expect(institutionComponents).toHaveLength(0);
  });
});
