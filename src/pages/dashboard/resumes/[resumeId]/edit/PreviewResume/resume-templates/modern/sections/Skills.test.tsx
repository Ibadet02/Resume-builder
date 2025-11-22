import { render, screen } from "@testing-library/react";
import Skills from "./Skills";

const mockSkills = ["skill1", "skill2"];

jest.mock("../../../utils/getContrastColor", () =>
  jest.fn(() => "contrastColor")
);

describe("Skills", () => {
  it("should render the Skills component with the correct fields", () => {
    render(<Skills skills={mockSkills} />);

    expect(screen.getByText("Skills")).toBeInTheDocument();
    mockSkills.forEach((skill) => {
      expect(screen.getByText(skill)).toBeInTheDocument();
    });
  });

  it("should not render the Skills component if there are no skills", () => {
    render(<Skills skills={[]} />);

    expect(screen.queryByText("Skills")).not.toBeInTheDocument();
  });
});
