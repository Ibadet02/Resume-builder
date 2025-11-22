import { render, screen } from "@testing-library/react";
import LanguageLevel from "./LanguageLevel";

describe("LanguageLevel", () => {
  it("should render the LanguageLevel component", () => {
    render(<LanguageLevel level={1} />);
    expect(screen.getByText("Beginner")).toBeInTheDocument();
  });
});
