import PersonalDetails from "./PersonalDetails";
import Skills from "./Skills";
import { Button } from "@mui/material";
import InstitutionInfo from "./InstitutionInfo";
import LanguageInfo from "./LanguageInfo";
import { Resume } from "../../../../../../redux/resume/resumeTypes";
import StyledEditResumeForm from "./index.styled";

export interface EditResumeFormProps {
  activeResume: Resume;
  handleSave: () => void;
}

const EditResumeForm: React.FC<EditResumeFormProps> = ({
  activeResume,
  handleSave,
}) => {
  const {
    resumeState: {
      firstName,
      lastName,
      address,
      email,
      phone,
      postCode,
      city,
      skills,
      education,
      employment,
      languages,
    },
  } = activeResume;

  return (
    <StyledEditResumeForm>
      <PersonalDetails
        firstName={firstName}
        lastName={lastName}
        address={address}
        email={email}
        phone={phone}
        postCode={postCode}
        city={city}
      />
      <Skills skills={skills} />
      <InstitutionInfo institutionType="education" data={education} />
      <InstitutionInfo institutionType="employment" data={employment} />
      <LanguageInfo languages={languages} />
      <Button
        variant="contained"
        color="primary"
        onClick={handleSave}
        type="button"
        sx={{ mt: 2 }}
      >
        Save Resume
      </Button>
    </StyledEditResumeForm>
  );
};

export default EditResumeForm;
