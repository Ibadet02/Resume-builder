import { render, screen } from "@testing-library/react";
import PersonalDetails from "./PersonalDetails";
import { MemoryRouter } from "react-router-dom";

const mockPersonalDetails = {
  firstName: "John",
  lastName: "Doe",
  headline: "Software Developer",
  email: "johndoe@gmail.com",
  phone: "+12356789",
  address: "Vasarhelyi pal utca 1",
  postCode: "1114",
  city: "Budapest",
};

jest.mock("../../../utils/getContrastColor", () =>
  jest.fn(() => "contrastColor")
);


describe("PersonalDetails", () => {

  const renderComponent = () =>
    render(
      <MemoryRouter>
        <PersonalDetails personalDetails={mockPersonalDetails} />
      </MemoryRouter>
    );
  it("should render the PersonalDetails component with the correct fields", () => {
    renderComponent();

    expect(
      screen.getByText(
        `${mockPersonalDetails.firstName} ${mockPersonalDetails.lastName}`
      )
    ).toBeInTheDocument();
    expect(screen.getByText(mockPersonalDetails.headline)).toBeInTheDocument();
    expect(screen.getByText(mockPersonalDetails.email)).toBeInTheDocument();
    expect(screen.getByText(mockPersonalDetails.phone)).toBeInTheDocument();
    expect(screen.getByText(mockPersonalDetails.address)).toBeInTheDocument();
    expect(
      screen.getByText(
        `${mockPersonalDetails.postCode} ${mockPersonalDetails.city}`
      )
    ).toBeInTheDocument();
  });
});
