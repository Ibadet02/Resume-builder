import StyledFormGroup from "./FormGroup.styled";

export interface FormGroupProps {
  label: string;
  type: string;
  id: string;
  placeholder?: string;
  handleChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  value?: string;
}

const FormGroup: React.FC<FormGroupProps> = ({
  label,
  type,
  id,
  placeholder,
  value,
  handleChange,
}) => {
  return (
    <StyledFormGroup>
      <label htmlFor={id} className="label">
        {label}
      </label>
      <input
        type={type}
        id={id}
        value={value}
        onChange={handleChange}
        className="input"
        placeholder={placeholder}
      />
    </StyledFormGroup>
  );
};

export default FormGroup;
