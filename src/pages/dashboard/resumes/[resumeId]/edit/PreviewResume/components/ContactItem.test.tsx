import { render, screen } from "@testing-library/react";
import ContactItem from "./ContactItem";

describe("ContactItem", () => {
  const renderComponent = () =>
    render(<ContactItem icon={<span>Icon</span>}>Contact Item</ContactItem>);
  it("should render the ContactItem component", () => {
    renderComponent();

    expect(screen.getByTestId("contact-item")).toBeInTheDocument();
  });

  it("should render the ContactItem component with the correct children", () => {
    renderComponent();

    expect(screen.getByText("Contact Item")).toBeInTheDocument();
  });

  it("should render the ContactItem component with the correct icon", () => {
    renderComponent();

    expect(screen.getByText("Icon")).toBeInTheDocument();
  })
});
