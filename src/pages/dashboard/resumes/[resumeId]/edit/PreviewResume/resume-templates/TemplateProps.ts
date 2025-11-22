import { INITIAL_RESUME_STATE } from "../../../../../../../constants/INITIAL_RESUME_STATE";
import {
  Education,
  Employment,
  Language,
} from "../../../../../../../redux/resume/resumeTypes";

export interface TemplateProps {
  resumeState: typeof INITIAL_RESUME_STATE;
}

export interface PersonalDetailsProps {
  personalDetails: {
    firstName: string;
    lastName: string;
    email: string;
    headline: string;
    phone: string;
    address: string;
    postCode: string;
    city: string;
  };
  color?: string;
}

export interface LanguagesProps {
  languages: Language[];
  color?: string;
}

export interface ExperienceProps {
  experiences: Employment[];
  color?: string;
}

export interface EducationProps {
  educations: Education[];
  color?: string;
}

export interface InstitutionProps<T extends Education | Employment> {
  institutionType: "employment" | "education";
  institutions: T[];
  color?: string;
}

export interface SkillsProps {
  skills: string[];
  color?: string;
}
