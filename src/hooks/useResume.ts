import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../redux/store";
import { fetchResumeById } from "../redux/resume/edit/actions/fetchResumeById";
import { saveActiveResume } from "../redux/resume/edit/actions/saveActiveResume";

const useResume = (resumeId?: string) => {
  const dispatch: AppDispatch = useDispatch();
  const { activeResume, loading, error } = useSelector(
    (state: RootState) => state.resume.edit
  );

  useEffect(() => {
    const handleFetchResumeById = async () => {
      if (resumeId) {
        await dispatch(fetchResumeById(resumeId));
      }
    };

    handleFetchResumeById();
  }, [dispatch, resumeId]);

  const handleSave = async () => {
    await dispatch(saveActiveResume());
  };

  return { activeResume, loading, error, handleSave };
};

export default useResume;
