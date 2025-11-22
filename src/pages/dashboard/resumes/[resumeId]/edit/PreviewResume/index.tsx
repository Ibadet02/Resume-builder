import AmericanTemplate from "./resume-templates/american";
import Template from "./resume-templates/Template";
import ModernTemplate from "./resume-templates/modern";
import { Resume } from "../../../../../../redux/resume/resumeTypes";
import StyledPreviewResume from "./index.styled";

interface PreviewResumeProps {
  activeResume: Resume;
}

const PreviewResume: React.FC<PreviewResumeProps> = ({ activeResume }) => {
  const displayTemplate = () => {
    switch (activeResume.resumeState.styles.template) {
      case "American":
        return <AmericanTemplate resumeState={resumeState} />;
      case "Modern":
        return <ModernTemplate resumeState={resumeState} />;
      default:
        return <AmericanTemplate resumeState={resumeState} />;
    }
  };

  const { resumeState } = activeResume;
  return (
    <StyledPreviewResume className="preview-resume">
      <Template styles={resumeState.styles}>{displayTemplate()}</Template>
    </StyledPreviewResume>
  );
};

export default PreviewResume;
