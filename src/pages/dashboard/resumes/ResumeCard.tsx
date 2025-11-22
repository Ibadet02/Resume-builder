import { faFile } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";
import { Link } from "react-router-dom";
import StyledResumeCard from "./ResumeCard.styled";

interface ResumeCardProps {
  path: string;
}

const ResumeCard: React.FC<ResumeCardProps> = ({ path }) => {
  return (
    <StyledResumeCard>
      <Link to={path} className="resume-card-link">
        <FontAwesomeIcon icon={faFile} />
      </Link>
    </StyledResumeCard>
  );
};

export default ResumeCard;
