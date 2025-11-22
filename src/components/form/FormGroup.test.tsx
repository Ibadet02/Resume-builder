import { fireEvent, render, screen } from "@testing-library/react";
import FormGroup, { FormGroupProps } from "./FormGroup";

describe("FormGroup", () => {
  const mockProps: FormGroupProps = {
    label: "Username",
    type: "text",
    id: "username",
    placeholder: "Enter your username",
    handleChange: jest.fn(),
    value: "John Doe",
  };
  const renderComponent = () => render(<FormGroup {...mockProps} />);

  test("renders with the correct label", () => {
    renderComponent();

    const labelElement = screen.getByText(mockProps.label); // label element

    // label element is in the document
    expect(labelElement).toBeInTheDocument();

    // label element has for attribute with the correct value
    expect(labelElement).toHaveAttribute("for", mockProps.id);
  });

  test("renders input with correct attributes", () => {
    renderComponent();

    // input element
    const inputElement = screen.getByLabelText(mockProps.label);

    // input element has type attribute with the correct value
    expect(inputElement).toHaveAttribute("type", mockProps.type);

    // input element has id attribute with the correct value
    expect(inputElement).toHaveAttribute("id", mockProps.id);

    // input element has placeholder attribute with the correct value
    expect(inputElement).toHaveAttribute("placeholder", mockProps.placeholder);

    // input value is correct
    expect(inputElement).toHaveValue(mockProps.value);
  });

  test("calls handleChange when input changes", ()=>{
    renderComponent();

    // input element
    const inputElement = screen.getByLabelText(mockProps.label);

    // changing the imput value
    fireEvent.change(inputElement, {target: {value: 'new value'}})

    // handleChange is called once
    expect(mockProps.handleChange).toHaveBeenCalledTimes(1)
  })
});
