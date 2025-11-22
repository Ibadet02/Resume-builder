import { render, screen } from "@testing-library/react";
import Languages from "./Languages";
import checkIfAnyPropertyExists from "../../../utils/checkIfAnyPropertyExists";

const mockLanguages = [
  {
    id: 0,
    language: "english",
    level: 2,
  },
];

jest.mock("../../../components/LanguageLevel", () =>
  jest.fn(() => <div data-testid="language-level">Language Level</div>)
);

jest.mock("../../../utils/checkIfAnyPropertyExists", () => jest.fn());

describe("Languages", () => {
  beforeEach(() => {
    (checkIfAnyPropertyExists as jest.Mock).mockReturnValue(true);
  });

  const renderComponent = () => render(<Languages languages={mockLanguages} />);

  it("should render the Language component with the language heading", () => {
    renderComponent();

    expect(screen.getByText("Languages")).toBeInTheDocument();
  });

  it("should render the Language component with the correct language fields", () => {
    renderComponent();

    expect(screen.getByText(mockLanguages[0].language)).toBeInTheDocument();
  });

  it("should render the LanguageLevel component", () => {
    renderComponent();

    expect(screen.getByTestId("language-level")).toBeInTheDocument();
  });

  it("should not render the component if checkIfAnyPropertyExists returns false", () => {
    (checkIfAnyPropertyExists as jest.Mock).mockReturnValue(false);

    renderComponent();

    expect(screen.queryByText("Languages")).not.toBeInTheDocument();
  });
});
