import { InstitutionProps } from "../../TemplateProps";
import {
  Education,
  Employment,
} from "../../../../../../../../../redux/resume/resumeTypes";
import { memo } from "react";
import StyledTitle from "./styles/Title.styled";
import StyledInstitution from "./Institution.styled";

const Institution = <T extends Education | Employment>({
  institutions,
  institutionType,
  color,
}: InstitutionProps<T>) => {
  const getTitle = () => {
    if (institutionType === "education") {
      return "Education";
    }

    return "Experience";
  };

  return (
    <StyledInstitution>
      <StyledTitle color={color}>{getTitle()}</StyledTitle>
      <ul className="institution-list">
        {institutions.map((institution) => {
          const { id, description, startDate, endDate } = institution;
          const isEmployment = institutionType === "employment";
          const field = isEmployment
            ? (institution as Employment).position
            : (institution as Education).fieldOfStudy;
          const name = isEmployment
            ? (institution as Employment).company
            : `${(institution as Education).school} - ${
                (institution as Education).degree
              }`;
          const city = isEmployment ? (institution as Employment).city : "";

          return (
            <li key={id} className="institution-item">
              <div className="institution-header">
                <div className="institution-details">
                  <h3 className="field">{`${field} ${
                    field && city && "-"
                  } ${city}`}</h3>
                  <p className="name">{name}</p>
                </div>
                <p className="date">
                  {startDate} {(endDate || startDate) && "-"} {endDate}
                </p>
              </div>
              {description && (
                <div
                  className="description"
                  dangerouslySetInnerHTML={{ __html: description }}
                />
              )}
            </li>
          );
        })}
      </ul>
    </StyledInstitution>
  );
};

export default memo(Institution);
