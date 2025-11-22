import styled from "styled-components";
import StyledPage from "../../../styles/page/StyledPage";

const StyledResumesPage = styled(StyledPage)`
  display: flex;
  flex-direction: column;
  width: 100%;
  .button {
    align-self: flex-start;
    flex: 0 0 auto;
    margin-bottom: 1rem;
    color: #1976d2;
    font-size: 1.2rem;
    padding: 1rem;
    border-radius: 5px;
  }
`;


export default StyledResumesPage;