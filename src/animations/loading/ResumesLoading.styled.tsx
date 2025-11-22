import styled from "styled-components";

const StyledResumesLoading = styled.section`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  padding: 1rem;
  .MuiSkeleton-root {
    background-color: ${({ theme }) => theme.colors.ghost};
  }
  /* background-color: ${(props) => props.theme.colors.grey}; */
  /* border-radius: 5px; */
  /* transition: background-color ${(props) => props.theme.transition.theme}; */
`;

export default StyledResumesLoading;
