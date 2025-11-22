import AmericanPersonalDetails from "./sections/PersonalDetails";
import AmericanSkills from "./sections/Skills";
import AmericanLanguages from "./sections/Languages";
import { TemplateProps } from "../TemplateProps";
import checkIfAnyPropertyExists from "../../utils/checkIfAnyPropertyExists";
import Institution from "./sections/Institution";
import StyledAmericanTemplate from "./index.styled";

const AmericanTemplate: React.FC<TemplateProps> = ({ resumeState }) => {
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
    styles: { color },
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
      <StyledAmericanTemplate data-testid="american-template">
        <AmericanPersonalDetails personalDetails={personalDetails} />
        {checkIfAnyPropertyExists(employment) && (
          <Institution
            institutionType="employment"
            institutions={employment}
            color={color}
          />
        )}
        {checkIfAnyPropertyExists(education) && (
          <Institution
            institutionType="education"
            institutions={education}
            color={color}
          />
        )}
        <AmericanSkills skills={skills} color={color} />
        <AmericanLanguages languages={languages} />
      </StyledAmericanTemplate>
    </>
  );
};

export default AmericanTemplate;
