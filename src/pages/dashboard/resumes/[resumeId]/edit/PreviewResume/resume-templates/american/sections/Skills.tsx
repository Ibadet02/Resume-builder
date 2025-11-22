import { memo } from "react";
import StyledTitle from "./styles/Title.styled";
import { SkillsProps } from "../../TemplateProps";
import StyledSkills from "./Skills.styled";

const Skills: React.FC<SkillsProps> = ({ skills }) => {
  if (skills.length === 0) return null;

  return (
    <StyledSkills>
      <StyledTitle>Skills</StyledTitle>
      <ul className="skill-list">
        {skills.map((skill) => (
          <li key={skill} className="skill-item">
            {skill}
          </li>
        ))}
      </ul>
    </StyledSkills>
  );
};

export default memo(Skills);
