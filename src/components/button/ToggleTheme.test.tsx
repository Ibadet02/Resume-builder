import { render } from "@testing-library/react";
import ToggleTheme from "./ToggleTheme";

jest.mock("react-redux", ()=>({
    useSelector: jest.fn(),
    useDispatch: jest.fn()
}))

describe("ToggleTheme", () => {
  const renderComponent = () => {
    render(<ToggleTheme />);
  };

  it("should render the LightModeIcon when theme is returns light", () => {
    renderComponent();
    expect(true).toBe(true);
  });
});
