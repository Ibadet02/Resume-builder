import styled from "styled-components";

const StyledInstitution = styled.section`
  .institution-list {
    display: flex;
    flex-direction: column;
    gap: 2em;
    list-style: none;
  }

  .institution-item {
    display: flex;
    align-items: baseline;
    gap: 1em;
  }

  .date {
    flex: 0 0 35%;
    font-weight: 550;
  }

  .other-info {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 0.1em;
  }

  .name,
  .date {
    color: ${(props) => props.color};
  }
`;

export default StyledInstitution;
