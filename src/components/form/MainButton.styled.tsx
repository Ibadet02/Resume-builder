import styled from "styled-components";

const StyledMainButton = styled.button`
  padding: 10px 20px;
  border: none;
  border-radius: 5px;
  cursor: ${(props) => (props.disabled ? "not-allowed" : "pointer")};
  background-color: ${(props) => (props.disabled ? "#ccc" : "#000")};
  color: ${(props) => (props.disabled ? "#000" : "#fff")};
`;

export default StyledMainButton;