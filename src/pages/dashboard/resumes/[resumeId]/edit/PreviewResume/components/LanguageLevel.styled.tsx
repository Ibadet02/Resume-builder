/* eslint-disable no-constant-binary-expression */
import styled from "styled-components";

const StyledLanguageLevel = styled.p`
  display: flex;
  justify-content: flex-end;
  flex: 0 0 45%;
  color: ${(props) => `${props.color}90` || "#878787"};
`;

export default StyledLanguageLevel;
