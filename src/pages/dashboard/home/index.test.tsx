import { render, screen } from "@testing-library/react";
import Home from ".";

describe("Home", () => {
  it("should render Home page successfully", () => {
    render(<Home />);

    expect(screen.getByText(/Home/i)).toBeInTheDocument()
  });
});
