import { TemplateProps } from "../TemplateProps";
import ModernPersonalDetails from "./sections/PersonalDetails";
import ModernSkills from "./sections/Skills";
import ModernLanguages from "./sections/Languages";
import ModernInstitution from "./sections/Institution";
import StyledModernTemplate from "./index.styled";
import checkIfAnyPropertyExists from "../../utils/checkIfAnyPropertyExists";

const ModernTemplate: React.FC<TemplateProps> = ({ resumeState }) => {
  const {
    // jobPosition,
    firstName,
    lastName,
    headline,
    email,
    phone,
    address,
    postCode,
    city,
    education,
    employment,
    languages,
    skills,
    styles,
  } = resumeState;

  const personalDetails = {
    firstName,
    lastName,
    email,
    headline,
    phone,
    address,
    postCode,
    city,
  };

  return (
    <>
      <StyledModernTemplate data-testid="modern-template">
        <div className="left-side" style={{ backgroundColor: styles.color }}>
          <ModernPersonalDetails
            personalDetails={personalDetails}
            color={styles.color}
          />
          <ModernSkills skills={skills} color={styles.color} />
          <ModernLanguages languages={languages} color={styles.color} />
        </div>
        <div className="right-side">
          {checkIfAnyPropertyExists(education) && (
            <ModernInstitution
              institutions={education}
              institutionType="education"
              color={styles.color}
            />
          )}
          {checkIfAnyPropertyExists(employment) && (
            <ModernInstitution
              institutions={employment}
              institutionType="employment"
              color={styles.color}
            />
          )}
        </div>
      </StyledModernTemplate>
    </>
  );
};

export default ModernTemplate;
