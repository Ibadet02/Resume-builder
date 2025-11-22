import styled from "styled-components";
import StyledSection from "./styles/Section.styled";

const StyledLanguages = styled(StyledSection)`
  .language-list {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1em;
    list-style: none;
  }

  .language-item {
    display: flex;
    gap: 1em;
    justify-content: space-between;
    align-items: center;
    margin-right: 50%;
  }
`;

export default StyledLanguages;