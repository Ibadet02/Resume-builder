import styled from "styled-components";

const StyledInstitution = styled.section`
  .institution-list {
    display: flex;
    flex-direction: column;
    gap: 2em;
    list-style: none;
    padding: 0;
  }

  .institution-item {
    display: flex;
    flex-direction: column;
    gap: 0.5em;
  }

  .institution-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
  }

  .institution-details {
    display: flex;
    flex-direction: column;
  }

  .field {
    font-weight: 550;
  }

  .name,
  .date {
    color: #878787;
  }
`;

export default StyledInstitution;