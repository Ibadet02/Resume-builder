import styled from "styled-components";
import StyledTemplate from "../styles/StyledTemplate";

const StyledModernTemplate = styled(StyledTemplate)`
  display: flex;
  width: 100%;
  height: 100%;
  overflow: hidden;

  .left-side {
    flex: 0 0 35%;
    display: flex;
    flex-direction: column;
    gap: 2em;
    padding: 1.4em;
  }

  .right-side {
    flex: 0 0 65%;
    padding: 1.4em;
    display: flex;
    flex-direction: column;
    gap: 2em;
  }
`;

export default StyledModernTemplate;
