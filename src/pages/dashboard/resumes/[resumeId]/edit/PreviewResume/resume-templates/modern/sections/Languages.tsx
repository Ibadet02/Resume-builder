import React, { memo } from "react";
import StyledTitle from "./styles/Title.styled";
import { LanguagesProps } from "../../TemplateProps";
import getContrastColor from "../../../utils/getContrastColor";
import LanguageLevel from "../../../components/LanguageLevel";
import checkIfAnyPropertyExists from "../../../utils/checkIfAnyPropertyExists";
import StyledLanguages from "./Languages.styled";

const Languages: React.FC<LanguagesProps> = ({ languages, color }) => {
  if (!checkIfAnyPropertyExists(languages)) {
    return null;
  }
  const contrastColor = getContrastColor(color as string);

  return (
    <StyledLanguages color={contrastColor}>
      <StyledTitle color={contrastColor}>Languages</StyledTitle>
      <ul className="language-list">
        {languages.map(({ id, language, level }) => {
          return (
            <li key={id} className="language-item">
              <p className="language-name">{language}</p>
              <LanguageLevel level={level} color={contrastColor} />
            </li>
          );
        })}
      </ul>
    </StyledLanguages>
  );
};

export default memo(Languages);
