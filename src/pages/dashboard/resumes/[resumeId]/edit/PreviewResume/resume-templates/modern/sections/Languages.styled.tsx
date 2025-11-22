import styled from "styled-components";


const StyledLanguages = styled.section`
  color: ${({ color }) => color};

  .language-list {
    display: flex;
    flex-direction: column;
    gap: 0.5em;
    list-style: none;
    font-weight: 550;
  }

  .language-item {
    display: flex;
    gap: 1em;
    justify-content: space-between;
    align-items: center;
  }
`;

export default StyledLanguages;