import { render, screen } from "@testing-library/react";
import Institution from "./Institution";
import {
  Education,
  Employment,
} from "../../../../../../../../../redux/resume/resumeTypes";

const mockEducation = [
  {
    id: 1,
    school: "BME",
    degree: "master",
    fieldOfStudy: "computer science",
    startDate: "2021-01-01",
    endDate: "2023-01-01",
    description: "this is a education description",
  },
];

const mockEmployment = [
  {
    id: 1,
    company: "company",
    position: "developer",
    city: "Budapest",
    startDate: "2021-01-01",
    endDate: "2023-01-01",
    description: "this is a employment description",
  },
];

describe("Institution", () => {
  const rednerComponent = (
    type: "education" | "employment",
    prop: Education[] | Employment[]
  ) => render(<Institution institutionType={type} institutions={prop} />);

  it("should render the Institution component with the correct heading", () => {
    rednerComponent("education", mockEducation);

    expect(screen.getByText("Education")).toBeInTheDocument();
  });

  it("should render the Institution component with the correct education fields", async () => {
    rednerComponent("education", mockEducation);

    expect(screen.getByText(mockEducation[0].fieldOfStudy)).toBeInTheDocument();
    expect(
      screen.queryByText(
        `${mockEducation[0].school} - ${mockEducation[0].degree}`
      )
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        `${mockEducation[0].startDate} - ${mockEducation[0].endDate}`
      )
    ).toBeInTheDocument();
    expect(screen.getByText(mockEducation[0].description)).toBeInTheDocument();
  });

  it("should render the Institution component with the correct employment fields", () => {
    rednerComponent("employment", mockEmployment);

    expect(screen.getByText(mockEmployment[0].company)).toBeInTheDocument();
    expect(
      screen.getByText(
        `${mockEmployment[0].position} - ${mockEmployment[0].city}`
      )
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        `${mockEmployment[0].startDate} - ${mockEmployment[0].endDate}`
      )
    ).toBeInTheDocument();
    expect(screen.getByText(mockEmployment[0].description)).toBeInTheDocument();
  });
});
