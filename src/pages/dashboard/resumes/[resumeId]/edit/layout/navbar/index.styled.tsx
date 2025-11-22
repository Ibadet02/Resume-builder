import styled from "styled-components";

const StyledNavbar = styled.nav`
  position: fixed;
  top: 0;
  right: 0;
  left: 0;
  height: 5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  background-color: ${(props) => props.theme.colors.grey};
  z-index: 1;
  transition: background-color ${(props) => props.theme.transition.theme};

  .nav-link {
    padding: 10px;
    text-decoration: none;
    color: ${(props) => props.theme.colors.text};
    transition: color ${(props) => props.theme.transition.theme},
      border-color ${(props) => props.theme.transition.theme};
    border-radius: 4px;
    border: 1px solid ${(props) => props.theme.colors.text};
    &:hover {
      color: ${(props) => props.theme.colors.ghost};
    }
  }
  .tools {
    display: flex;
    align-items: center;
    gap: 2rem;
  }
`;

export default StyledNavbar;
