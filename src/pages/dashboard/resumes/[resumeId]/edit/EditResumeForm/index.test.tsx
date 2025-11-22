import { fireEvent, render, screen } from "@testing-library/react";
import EditResumeForm, { EditResumeFormProps } from ".";
import {
  Education,
  Employment,
  Language,
  Resume,
} from "../../../../../../redux/resume/resumeTypes";
import { ThemeProvider } from "styled-components";

jest.mock("./PersonalDetails", () =>
  jest.fn(() => <div data-testid="personal-details">PersonalDetails</div>)
);

jest.mock("./Skills", () =>
  jest.fn(() => <div data-testid="skills">Skills</div>)
);

jest.mock("./InstitutionInfo", () =>
  jest.fn(() => <div data-testid="institution-info">Institution Info</div>)
);

jest.mock("./LanguageInfo", () =>
  jest.fn(() => <div data-testid="language-info">Language Info</div>)
);

const mockTheme = {
  colors: { body: "", text: "" },
  commonColors: { white: "" },
  transition: { theme: "" },
};

describe("EditResumeForm", () => {
  let mockProps: EditResumeFormProps;
  beforeEach(() => {
    mockProps = {
      activeResume: {
        resumeState: {
          jobPosition: "Software Developer",
          firstName: "John",
          lastName: "Doe",
          headline: "Software Developer",
          address: "123 Main St",
          email: "john.doe@example.com",
          phone: "123-456-7890",
          postCode: "12345",
          city: "Sample City",
          skills: ["React", "TypeScript"],
          education: [] as Education[],
          employment: [] as Employment[],
          languages: [] as Language[],
        },
      } as Resume,
      handleSave: jest.fn(),
    };
  });
  const renderComponent = () => {
    render(
      <ThemeProvider theme={mockTheme}>
        <EditResumeForm {...mockProps} />
      </ThemeProvider>
    );
  };
  it("renders all sections correctly", () => {
    renderComponent();

    expect(screen.getByTestId("personal-details")).toBeInTheDocument();
    expect(screen.getByTestId("skills")).toBeInTheDocument();
    expect(screen.getAllByTestId("institution-info")).toHaveLength(2); // education + employment
    expect(screen.getByTestId("language-info")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /save resume/i })
    ).toBeInTheDocument();
  });

  it("calls handleSave when save button is clicked", async () => {
    renderComponent();

    const saveButton = screen.getByRole("button", { name: /save resume/i });

    fireEvent.click(saveButton);

    expect(mockProps.handleSave).toHaveBeenCalledTimes(1);
  });
});
