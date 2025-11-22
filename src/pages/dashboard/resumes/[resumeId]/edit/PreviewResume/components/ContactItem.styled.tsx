import styled from "styled-components";

const StyledContactItem = styled.li`
  color: ${(props) => props.color};
  display: flex;
  align-items: center;
  gap: 0.5rem;

  svg {
    color: ${(props) => props.color};
    font-size: 1.2em;
  }
`;

export default StyledContactItem;
