import { render, screen } from "@testing-library/react";
import ResumeCard from "./ResumeCard";
import { MemoryRouter } from "react-router-dom";

describe("ResumeCard", () => {
  it("should render correctly", () => {
    render(
      <MemoryRouter>
        <ResumeCard path="/path" />
      </MemoryRouter>
    );
    expect(screen.getByRole("link")).toBeInTheDocument();
    expect(screen.getByRole("link")).toHaveAttribute("href", "/path");
  });
});
