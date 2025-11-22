import styled from "styled-components";

const StyledFormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.3rem;

  .input {
    padding: 0.5rem;
    border: 1px solid #ccc;
    border-radius: 3px;
  }

  .label {
    font-weight: 500;
  }
`;

export default StyledFormGroup;