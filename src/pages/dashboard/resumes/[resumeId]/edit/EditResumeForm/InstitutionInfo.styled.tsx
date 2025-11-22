import styled from "styled-components";

const StyledInstitutionInfo = styled.div`
  padding: 2rem;
  margin-bottom: 1rem;
  border-radius: 8px;
  border: 1px solid #dee2e6;
  background-color: ${(props) => props.theme.colors.body};
  transition: background-color ${(props) => props.theme.transition.theme};
`;

export default StyledInstitutionInfo;