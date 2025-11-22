import { render, screen } from "@testing-library/react";
import FormNavigator from "./FormNavigator";
import { MemoryRouter } from "react-router-dom";

describe("FormNavigator", () => {
  test("renders the correct content if isSigningUp is true", () => {
    render(
      <MemoryRouter>
        <FormNavigator isSigningUp={true} />
      </MemoryRouter>
    );

    expect(screen.getByText("Sign In")).toBeInTheDocument();
  });

  test("renders the correct content if isSigningUp is false", () => {
    render(
      <MemoryRouter>
        <FormNavigator />
      </MemoryRouter>
    );

    expect(screen.getByText("Sign Up")).toBeInTheDocument();
  });
});
