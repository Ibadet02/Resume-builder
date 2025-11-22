import { useEffect } from "react";
import ResumeCards from "./resumes/ResumeCards";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../redux/store";
import StyledDashboard from "./index.styled";
import { fetchResumes } from "../../redux/resume/list/actions/fetchResumes";
import ResumesLoading from "../../animations/loading/ResumesLoading";

const Dashboard = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { list, loading, error } = useSelector(
    (state: RootState) => state.resume.list
  );

  useEffect(() => {
    const handleFetchResumes = async () => {
      await dispatch(fetchResumes());
    };
    handleFetchResumes();
  }, [dispatch]);

  if (loading) {
    return <ResumesLoading />;
  }

  if (error) {
    return <div>Error Message: {error}</div>;
  }

  return (
    <StyledDashboard>
      <ResumeCards resumes={list} isResumesLoading={loading} />
    </StyledDashboard>
  );
};

export default Dashboard;
