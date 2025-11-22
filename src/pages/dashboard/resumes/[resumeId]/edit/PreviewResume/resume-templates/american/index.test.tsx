import { render, screen } from "@testing-library/react";
import AmericanTemplate from ".";
import { INITIAL_RESUME_STATE } from "../../../../../../../../constants/INITIAL_RESUME_STATE";
import checkIfAnyPropertyExists from "../../utils/checkIfAnyPropertyExists";

jest.mock("./sections/PersonalDetails", () =>
  jest.fn(() => (
    <div data-testid="american-personal-details">Personal Details</div>
  ))
);

jest.mock("./sections/Institution", () =>
  jest.fn(() => <div data-testid="american-institution">Institution</div>)
);

jest.mock("./sections/Skills", () =>
  jest.fn(() => <div data-testid="american-skills">Skills</div>)
);

jest.mock("./sections/Languages", () =>
  jest.fn(() => <div data-testid="american-languages">Languages</div>)
);

jest.mock("../../utils/checkIfAnyPropertyExists", () => jest.fn());

describe("AmericanTemplate", () => {
  beforeEach(() => {
    (checkIfAnyPropertyExists as jest.Mock).mockReturnValue(true);
  });

  const renderComponent = () => {
    render(<AmericanTemplate resumeState={INITIAL_RESUME_STATE} />);
  };

  it("should render the AmericanTemplate component", () => {
    renderComponent();

    expect(screen.getByTestId("american-template")).toBeInTheDocument();
  });

  it("should render the AmericanPersonalDetails component", () => {
    renderComponent();

    expect(screen.getByTestId("american-personal-details")).toBeInTheDocument();
  });

  it("should render the Institution components", () => {
    renderComponent();

    const institutionComponents = screen.getAllByTestId("american-institution");
    expect(institutionComponents).toHaveLength(2);
  });

  it("should render the AmericanSkills component", () => {
    renderComponent();

    expect(screen.getByTestId("american-skills")).toBeInTheDocument();
  });

  it("should render the AmericanLanguages component", () => {
    renderComponent();

    expect(screen.getByTestId("american-languages")).toBeInTheDocument();
  });

  it("should not render the Institution components when checkIfAnyPropertyExists returns false", () => {
    (checkIfAnyPropertyExists as jest.Mock).mockReturnValue(false);

    renderComponent();

    const institutionComponents = screen.queryAllByTestId(
      "american-institution"
    );
    expect(institutionComponents).toHaveLength(0);
  });
});
