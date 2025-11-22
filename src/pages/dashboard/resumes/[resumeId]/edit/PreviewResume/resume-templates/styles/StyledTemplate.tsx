import styled from "styled-components";

const StyledTemplate = styled.article`
  background-color: #fff;
  border-radius: 0.5rem;
  min-height: 1122px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.2);
  @media print {
    width: 210mm;
    margin: 0 auto;
  }
`;

export default StyledTemplate;
