import styled from "styled-components";

const StyledSidebar = styled.nav`
  display: flex;
  flex-direction: column;
  flex: 0 0 14rem;
  gap: 0.5rem;
  width: 200px;
  height: 100vh;
  padding: 1rem;
  background-color: ${(props) => props.theme.colors.grey};
  border-right: 1px solid #dee2e6;
  transition: background-color ${(props) => props.theme.transition.theme};

  .nav-link {
    text-decoration: none;
    color: ${(props) => props.theme.colors.text};
    padding: 0.5rem;
    border-radius: 5px;
    transition: color ${(props) => props.theme.transition.theme},
      background-color ${(props) => props.theme.transition.theme};

    &:hover {
      background-color: ${(props) => props.theme.colors.shadow};
    }

    &.active {
      background-color: ${(props) => props.theme.colors.shadow};
    }
  }

  .button {
    margin-top: auto;
  }
`;

export default StyledSidebar;
