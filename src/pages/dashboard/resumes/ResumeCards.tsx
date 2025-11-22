import React from "react";
import ResumeCard from "./ResumeCard";
import PlaceholderLoading from "react-placeholder-loading";
import { Resume } from "../../../redux/resume/resumeTypes";
import StyledResumeCards from "./ResumeCards.styled";

interface ResumeCardsProps {
  resumes: Resume[];
  isResumesLoading: boolean;
}

const ResumeCards: React.FC<ResumeCardsProps> = ({
  resumes,
  isResumesLoading,
}) => {
  if (isResumesLoading) {
    return <PlaceholderLoading shape="rect" width={60} height={60} />;
  }

  if (!resumes.length) {
    return <div>There is no resume created by you</div>;
  }

  return (
    <StyledResumeCards>
      {resumes.map((resume) => {
        return (
          <ResumeCard
            key={resume.id}
            path={`/dashboard/resumes/${resume.id}/edit`}
          />
        );
      })}
    </StyledResumeCards>
  );
};

export default ResumeCards;
