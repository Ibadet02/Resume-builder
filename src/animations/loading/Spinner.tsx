import { ring2 } from "ldrs";
import StyledSpinner from "./Spinner.styled";
ring2.register();

const Spinner = () => {
  return (
    <StyledSpinner>
      <div
        className="l-ring-2"
        style={{
          width: "60px",
          height: "60px",
          border: "5px solid red",
          borderRadius: "50%",
          opacity: 0.1,
          animation: "spin 0.8s linear infinite"
        }}
      ></div>
    </StyledSpinner>
  );
};

export default Spinner;
