import { memo } from "react";
import {
  Education,
  Employment,
} from "../../../../../../../../../redux/resume/resumeTypes";
import { InstitutionProps } from "../../TemplateProps";
import StyledTitle from "./styles/Title.styled";
import getContrastColor from "../../../utils/getContrastColor";
import StyledInstitution from "./Institution.styled";

const Institution = <T extends Education | Employment>({
  institutions,
  institutionType,
  color,
}: InstitutionProps<T>) => {
  const contrastColor =
    getContrastColor(color as string) === "#FFFFFF" ? color : "#878787";
  const getTitle = () => {
    if (institutionType === "education") {
      return "Education";
    }

    return "Experience";
  };

  return (
    <StyledInstitution color={contrastColor}>
      <StyledTitle>{getTitle()}</StyledTitle>
      <ul className="institution-list">
        {institutions.map((institution) => {
          const { id, description, startDate, endDate } = institution;
          const isEmployment = institutionType === "employment";
          const field = isEmployment
            ? (institution as Employment).position
            : (institution as Education).fieldOfStudy;
          const name = isEmployment
            ? (institution as Employment).company
            : `${(institution as Education).school}, ${
                (institution as Education).degree
              }`;
          const city = (institution as Employment).city;

          return (
            <li key={id} className="institution-item">
              <p className="date">
                {(startDate || endDate) && `${startDate} - ${endDate}`}
              </p>
              <div className="other-info">
                {field && <h3 className="field">{field}</h3>}
                {(name || city) && (
                  <p className="name">
                    {name}
                    {name && city && ","} {city}
                  </p>
                )}
                {description && (
                  <div
                    className="description"
                    dangerouslySetInnerHTML={{ __html: description }}
                  />
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </StyledInstitution>
  );
};

export default memo(Institution);
