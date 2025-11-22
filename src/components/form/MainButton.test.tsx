import { render, screen } from "@testing-library/react";
import MainButton from "./MainButton";

describe("MainButton", () => {
  it("renders with the correct text", () => {
    render(<MainButton text="Button text" />);

    const button = screen.getByRole("button", { name: /button text/i });
    expect(button).toBeInTheDocument();
  });

  it("is disabled when isDisabled is true", () => {
    render(<MainButton text="Button text" isDisabled />);

    const button = screen.getByRole("button", { name: /button text/i });
    expect(button).toBeDisabled();
  });

  it("is enabled when the disabled is false", () => {
    render(<MainButton text="Button text" />);

    const button = screen.getByRole("button", { name: /button text/i });
    expect(button).toBeEnabled();
  });
});
