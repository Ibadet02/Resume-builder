import styled from "styled-components";

const StyledTitle = styled.h2`
  display: flex;
  align-items: center;
  gap: 1em;
  font-size: 2em;
  margin-bottom: .5em;
  color: ${(props) => props.color};

  &:after {
    content: "";
    flex: 1 1 0;
    height: 1px;
    background-color: ${(props) => props.color || '#b1acac'};
  }
`;

export default StyledTitle;
