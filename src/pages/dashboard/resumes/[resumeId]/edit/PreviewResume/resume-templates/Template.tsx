import React from "react";
import { Styles } from "../../../../../../../redux/resume/resumeTypes";
import StyledTemplate from "./Template.styled";

interface TemplateProps {
  children: React.ReactNode;
  styles: Styles;
}

const Template: React.FC<TemplateProps> = ({ children, styles }) => {
  const { fontFamily, fontSize, lineHeight } = styles;

  return (
    <StyledTemplate
      id="resume-preview"
      data-testid="template"
      className="template"
      style={{
        fontFamily,
        fontSize: `${fontSize}px`,
        lineHeight,
      }}
    >
      {children}
    </StyledTemplate>
  );
};

export default Template;
