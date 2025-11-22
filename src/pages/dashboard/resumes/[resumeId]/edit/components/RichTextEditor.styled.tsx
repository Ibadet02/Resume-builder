import styled from "styled-components";

const StyledRichRextEditor = styled.div`
  .rsw-ce {
    background-color: ${({ theme }) => theme.commonColors.white};
    color: black;
  }

  .rsw-ce ul {
    list-style: disc;
    padding-left: 2em;
  }

  .rsw-ce ol {
    list-style: decimal;
    padding-left: 2em;
  }
`;

export default StyledRichRextEditor;
