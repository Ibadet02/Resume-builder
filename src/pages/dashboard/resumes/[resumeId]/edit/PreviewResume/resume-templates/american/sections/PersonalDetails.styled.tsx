import styled from "styled-components";
import StyledSection from "./styles/Section.styled";

const StyledPersonalDetails = styled(StyledSection)`
  display: flex;
  justify-content: space-between;

  .details-heading {
    flex: 1;
  }

  .name {
    font-size: 1.5em;
    font-weight: bold;
    margin: 0;
  }

  .headline {
    font-size: 1.2em;
    color: #555;
  }

  .contact-list {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 0.5em;
    padding: 0;
    list-style: none;
  }

  .contact-link {
    color: #000;
    text-decoration: none;
  }
`;

export default StyledPersonalDetails;
