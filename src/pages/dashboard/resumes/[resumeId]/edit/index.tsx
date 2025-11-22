import EditResumeForm from "./EditResumeForm/index";
import PreviewResume from "./PreviewResume";
import Navbar from "./layout/navbar";
import { useParams } from "react-router-dom";
import useResume from "../../../../../hooks/useResume";
import StyledEditResumePage from "./index.styled";

const EditResumePage = () => {
  const { resumeId } = useParams();
  const { activeResume, loading, error, handleSave } = useResume(resumeId);

  const renderLayout = () => {
    if (loading) {
      return <div>Layout Loading...</div>;
    }
    if (error) {
      return <div>Error: {error}</div>;
    }
    if (!activeResume) {
      return <div>No resume found</div>;
    }

    return (
      <>
        <Navbar styles={activeResume.resumeState.styles} />
        <div className="resume-layout">
          <EditResumeForm activeResume={activeResume} handleSave={handleSave} />
          <PreviewResume activeResume={activeResume} />
        </div>
      </>
    );
  };

  return <StyledEditResumePage>{renderLayout()}</StyledEditResumePage>;
};

export default EditResumePage;
