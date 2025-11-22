import React, { memo } from "react";
import StyledTitle from "./styles/Title.styled";
import { LanguagesProps } from "../../TemplateProps";
import LanguageLevel from "../../../components/LanguageLevel";
import checkIfAnyPropertyExists from "../../../utils/checkIfAnyPropertyExists";
import StyledLanguages from "./Languages.styled";

const Languages: React.FC<LanguagesProps> = ({ languages }) => {
  if (!checkIfAnyPropertyExists(languages)) {
    return null;
  }

  return (
    <StyledLanguages>
      <StyledTitle>Languages</StyledTitle>
      <ul className="language-list">
        {languages.map(({ id, language, level }, index) => {
          if (!checkIfAnyPropertyExists([languages[index]])) {
            return null;
          }
          return (
            <li key={id} className="language-item">
              <p className="language-name">{language}</p>
              <LanguageLevel level={level} color="#878787" />
            </li>
          );
        })}
      </ul>
    </StyledLanguages>
  );
};

export default memo(Languages);
