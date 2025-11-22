import React from "react";
import generateLangLevelText from "../utils/generateLangLevelText";
import StyledLanguageLevel from "./LanguageLevel.styled";



interface LanguageLevelProps {
  level: number;
  color?: string;
}

const LanguageLevel: React.FC<LanguageLevelProps> = ({ level, color }) => {
  const langLevelAsText = generateLangLevelText(level);

  return (
    <StyledLanguageLevel color={color}>{langLevelAsText}</StyledLanguageLevel>
  );
};

export default LanguageLevel;
