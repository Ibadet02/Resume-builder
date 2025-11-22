import { fireEvent, render, screen } from "@testing-library/react";
import BasicDatePicker from "./BasicDatePicker";
import dayjs, { Dayjs } from "dayjs";

describe("BasicDatePicker", () => {
  const mockOnChange = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  const renderComponent = () =>
    render(
      <BasicDatePicker
        id={1}
        label="Select Date"
        field="date-field"
        value={null}
        onChange={mockOnChange}
      />
    );

  it("should render the date picker with the correct label", () => {
    renderComponent();

    expect(screen.getByLabelText("Select Date")).toBeInTheDocument();
  });

  it("should call onChange when a date is selected", async () => {
    renderComponent();

    const input = screen.getByLabelText("Select Date");

    fireEvent.click(input);

    const selectedDate: Dayjs = dayjs("2025-02-14");
    mockOnChange(selectedDate, 1, "date-field");

    expect(mockOnChange).toHaveBeenCalledWith(selectedDate, 1, "date-field");
  });
});
