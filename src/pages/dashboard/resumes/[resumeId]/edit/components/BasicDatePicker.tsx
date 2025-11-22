import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { Dayjs } from "dayjs";
import StyledBasicDatePicker from "./BasicDatePicker.styled";

interface BasicDatePickerProps {
  id: number;
  label: string;
  field: string;
  value: Dayjs | null;
  onChange: (newValue: Dayjs | null, id: number, field: string) => void;
}

const BasicDatePicker: React.FC<BasicDatePickerProps> = ({
  label,
  field,
  id,
  value,
  onChange,
}) => {
  return (
    <StyledBasicDatePicker>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <DemoContainer components={["DatePicker"]}>
          <DatePicker
            data-testid={field}
            className="date-picker"
            label={label}
            value={value || null}
            onChange={(newValue: Dayjs | null) => onChange(newValue, id, field)}
          />
        </DemoContainer>
      </LocalizationProvider>
    </StyledBasicDatePicker>
  );
};

export default BasicDatePicker;
