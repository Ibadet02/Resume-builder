import { render, screen } from "@testing-library/react";
import Template from "./Template";
import { Styles } from "../../../../../../../redux/resume/resumeTypes";

const mockChildren = "mockChildren";

describe("Template", () => {
    const renderComponent = () => render(<Template children={mockChildren} styles={{} as Styles} />);
  it("should render the Template component", () => {
    renderComponent();

    expect(screen.getByTestId("template")).toBeInTheDocument();
  });

  it("should render the Template component with the correct children", () => {
    renderComponent();

    expect(screen.getByText(mockChildren)).toBeInTheDocument();
  });
});
