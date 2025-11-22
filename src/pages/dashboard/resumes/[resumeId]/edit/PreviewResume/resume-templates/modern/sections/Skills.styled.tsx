import styled from "styled-components";

const StyledSkills = styled.section`
  color: ${(props) => props.color};

  .skills {
    display: flex;
    flex-direction: column;
    gap: 0.5em;
    list-style: none;
    font-weight: 550;
  }
`;

export default StyledSkills;