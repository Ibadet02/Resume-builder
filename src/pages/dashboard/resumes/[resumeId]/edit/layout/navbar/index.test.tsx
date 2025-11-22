import { Styles } from "../../../../../../../redux/resume/resumeTypes";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Navbar from ".";
import { downloadResume } from "../../../../../../../redux/resume/download/actions/downloadResume";
import { ThemeProvider } from "styled-components";

const dummyStyles = {} as Styles;

const mockDispatch = jest.fn();

jest.mock("react-redux", () => ({
  useDispatch: jest.fn(() => mockDispatch),
  useSelector: jest.fn((fn) =>
    fn({
      resume: {
        download: {
          loading: false,
          error: null,
          success: false,
        },
      },
    })
  ),
}));

jest.mock(
  "../../../../../../../redux/resume/download/actions/downloadResume",
  () => ({
    downloadResume: jest.fn(),
  })
);

const mockTheme = {
  colors: { body: "", ghost: "", grey: "" },
  transition: { theme: "" },
};

describe("Navbar", () => {
  beforeEach(() => {
    mockDispatch.mockClear();
  });

  const renderComponent = () =>
    render(
      <MemoryRouter>
        <ThemeProvider theme={mockTheme}>
          <Navbar styles={dummyStyles} />
        </ThemeProvider>
      </MemoryRouter>
    );

  it("should render dashboard link and dashboard button", () => {
    renderComponent();

    expect(screen.getByText("Dashboard")).toBeInTheDocument();
    expect(screen.getByText("Download")).toBeInTheDocument();
  });

  it("should call downloadResume action creator when download button is clicked", () => {
    renderComponent();

    const downloadButton = screen.getByText("Download");

    downloadButton.click();

    expect(mockDispatch).toHaveBeenCalledWith(downloadResume());
  });

  // it("should disable the download button when loading is true", async () => {
  //   (useSelector as unknown as jest.Mock).mockReturnValueOnce(
  //     (fn: (arg0: { resumes: { download: { loading: boolean } } }) => any) =>
  //       fn({
  //         resumes: {
  //           download: {
  //             loading: true,
  //           },
  //         },
  //       })
  //   );
  //   renderComponent();

  //   const button = screen.getByRole("button", { name: /Download/i });
  //   expect(button).toBeDisabled();
  // });
});
