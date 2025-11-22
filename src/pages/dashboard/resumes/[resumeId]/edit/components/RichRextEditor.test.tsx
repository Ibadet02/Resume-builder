import { render, screen } from "@testing-library/react";
import RichRextEditor from "./RichRextEditor";
import { ThemeProvider } from "styled-components";

jest.mock("react-redux", () => ({
  useDispatch: jest.fn(() => jest.fn()),
}));

const mockTheme = {
  commonColors: { white: "" },
}

describe("RichRextEditor", () => {
  it("should render the rich text editor with the correct label", () => {
    render(
      <ThemeProvider theme={mockTheme}>
        <RichRextEditor value="test" id={1} instutionType="education" />
      </ThemeProvider>
    );

    const label = screen.getByText("Description");

    expect(label).toBeInTheDocument();
  });
});
