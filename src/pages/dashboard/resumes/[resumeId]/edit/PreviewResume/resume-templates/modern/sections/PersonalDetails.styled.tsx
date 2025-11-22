import styled from "styled-components";


const StyledPersonalDetails = styled.section`
  color: ${({ color }) => color};

  .contact-list {
    display: flex;
    flex-direction: column;
    gap: 0.5em;
    list-style: none;
  }

  .contact-link {
    color: ${({ color }) => color};
    text-decoration: none;
  }
`;

export default StyledPersonalDetails;