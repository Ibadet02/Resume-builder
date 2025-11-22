import styled from "styled-components";
import StyledSection from "./styles/Section.styled";

const StyledSkills = styled(StyledSection)`
  .skill-list {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 0.8em;
    list-style: none;
  }
`;

export default StyledSkills;