import styled from "styled-components";

const StyledEditResumeForm = styled.form`
  flex: 0 0 50%;
  padding-bottom: 1rem;
  border-right: 1px solid #dee2e6;
  overflow-y: auto;

  .MuiPaper-root {
    border-bottom: 1px solid ${(props) => props.theme.colors.text};
    transition: border-bottom ${(props) => props.theme.transition.theme};
  }

  .MuiCollapse-root {
    background-color: ${(props) => props.theme.colors.body};
    color: ${(props) => props.theme.colors.text};
    /* transition: ${(props) => props.theme.transition.theme} !important; */
  }

  .accordion-header {
    background-color: ${(props) => props.theme.colors.body};
    color: ${(props) => props.theme.colors.text};
    font-size: 1.5rem;
    transition: background-color ${(props) => props.theme.transition.theme},
      color ${(props) => props.theme.transition.theme};
  }

  .MuiAccordionSummary-expandIconWrapper {
    color: ${(props) => props.theme.colors.text};
  }

  .MuiInputBase-root {
    background-color: ${(props) => props.theme.commonColors.white};
    transition: background-color ${(props) => props.theme.transition.theme};
  }

`;

export default StyledEditResumeForm;
