import { useEffect } from "react";
import ResumeCards from "./ResumeCards";
import Button from "@mui/material/Button";
import AddIcon from "@mui/icons-material/Add";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../../redux/store";
import { useNavigate } from "react-router-dom";
import StyledResumesPage from "./index.styled";
import { createResume } from "../../../redux/resume/list/actions/createResume";
import { fetchResumes } from "../../../redux/resume/list/actions/fetchResumes";
import ResumesLoading from "../../../animations/loading/ResumesLoading";

const ResumesPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const { list, loading, error } = useSelector(
    (state: RootState) => state.resume.list
  );

  const handleCreateResume = async () => {
    const result = await dispatch(createResume());
    if (createResume.fulfilled.match(result)) {
      navigate(`/dashboard/resumes/${result.payload.id}/edit`);
    }
  };

  useEffect(() => {
    const handleFetchResumes = async () => {
      await dispatch(fetchResumes());
    };
    handleFetchResumes();
  }, [dispatch]);

  const showContent = () => {
    if (loading) {
      return <ResumesLoading />;
    }

    if (error) {
      return <div>Error Message</div>;
    }

    return <ResumeCards resumes={list} isResumesLoading={loading} />;
  };

  return (
    <StyledResumesPage>
      <Button
        onClick={handleCreateResume}
        variant="outlined"
        className="button"
        endIcon={<AddIcon />}
      >
        Create a new resume
      </Button>
      {showContent()}
    </StyledResumesPage>
  );
};

export default ResumesPage;
