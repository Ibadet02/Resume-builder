import React, { memo } from "react";
import { SkillsProps } from "../../TemplateProps";
import StyledTitle from "./styles/Title.styled";
import getContrastColor from "../../../utils/getContrastColor";
import StyledSkills from "./Skills.styled";



const Skills: React.FC<SkillsProps> = ({ skills, color }) => {
  if (skills.length === 0) return null;
  
  const contrastColor = getContrastColor(color as string);

  return (
    <StyledSkills color={contrastColor}>
      <StyledTitle color={contrastColor}>Skills</StyledTitle>
      <ul className="skills">
        {skills.map((skill, index) => (
          <li key={index} className="skill">{skill}</li>
        ))}
      </ul>
    </StyledSkills>
  );
};

export default memo(Skills);
