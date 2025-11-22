import { useDispatch } from "react-redux";

import { fireEvent, render, screen } from "@testing-library/react";
import InstitutionInfo from "./InstitutionInfo";
import { Education } from "../../../../../../redux/resume/resumeTypes";
import {
  addEducationField,
  removeEducationField,
  updateEducationField,
} from "../../../../../../redux/resume/edit/editSlice";
import { ThemeProvider } from "styled-components";

jest.mock("../../../../../../redux/resume/edit/editSlice", () => ({
  addEducationField: jest.fn(),
  addEmploymentField: jest.fn(),
  removeEducationField: jest.fn(),
  removeEmploymentField: jest.fn(),
  updateEducationField: jest.fn(),
  updateEmploymentField: jest.fn(),
}));

jest.mock("react-redux", () => ({
  useDispatch: jest.fn(() => jest.fn()),
}));

const mockTheme = {
  colors: { body: "" },
  transition: { theme: "" },
  commonColors: { white: "" },
};

describe("InstitutionInfo", () => {
  it("should render the component", () => {
    render(
      <ThemeProvider theme={mockTheme}>
        <InstitutionInfo
          data={[
            {
              id: 0,
              school: "",
              degree: "",
              fieldOfStudy: "",
              startDate: "",
              endDate: "",
              description: "",
            },
          ]}
          institutionType="education"
        />
      </ThemeProvider>
    );

    expect(screen.getByText("Remove")).toBeInTheDocument();
  });

  it("should dispatch updateEducationField when handleFieldChange is called", () => {
    const mockDispatch = jest.fn();
    (useDispatch as unknown as jest.Mock).mockReturnValue(mockDispatch);

    const data: Education[] = [
      {
        id: 0,
        school: "",
        degree: "",
        fieldOfStudy: "",
        startDate: "",
        endDate: "",
        description: "",
      },
    ];

    render(
      <ThemeProvider theme={mockTheme}>
        <InstitutionInfo data={data} institutionType="education" />
      </ThemeProvider>
    );

    const input = screen.getByLabelText("School");

    fireEvent.change(input, { target: { value: "Test School" } });

    expect(mockDispatch).toHaveBeenCalled();
    expect(updateEducationField).toHaveBeenCalled();
  });

  it("should dispatch addEducationField when Add button is clicked and institutionType is equal to education", () => {
    const mockDispatch = jest.fn();
    (useDispatch as unknown as jest.Mock).mockReturnValue(mockDispatch);

    const data: Education[] = [
      {
        id: 0,
        school: "",
        degree: "",
        fieldOfStudy: "",
        startDate: "",
        endDate: "",
        description: "",
      },
    ];

    render(
      <ThemeProvider theme={mockTheme}>
        <InstitutionInfo data={data} institutionType="education" />
      </ThemeProvider>
    );

    const button = screen.getByText("Add");

    fireEvent.click(button);

    expect(mockDispatch).toHaveBeenCalled();
    expect(addEducationField).toHaveBeenCalled();
  });

  it("should dispatch removeEducationField when Remove button is clicked and institutionType is equal to education", () => {
    const mockDispatch = jest.fn();
    (useDispatch as unknown as jest.Mock).mockReturnValue(mockDispatch);

    const data: Education[] = [
      {
        id: 0,
        school: "",
        degree: "",
        fieldOfStudy: "",
        startDate: "",
        endDate: "",
        description: "",
      },
      {
        id: 1,
        school: "",
        degree: "",
        fieldOfStudy: "",
        startDate: "",
        endDate: "",
        description: "",
      },
    ];

    render(
      <ThemeProvider theme={mockTheme}>
        <InstitutionInfo data={data} institutionType="education" />
      </ThemeProvider>
    );

    const buttons = screen.getAllByText("Remove");

    fireEvent.click(buttons[0]);

    expect(mockDispatch).toHaveBeenCalled();
    expect(removeEducationField).toHaveBeenCalled();
  });
});
