import React from "react";
import StyledResumesLoading from "./ResumesLoading.styled";
import { Skeleton } from "@mui/material";

const ResumesLoading = () => {
  return (
    <StyledResumesLoading>
      {[...Array(6)].map((_, index) => (
        <Skeleton key={index} variant="rounded" animation="wave" width={210} height={120} />
      ))}
    </StyledResumesLoading>
  );
};

export default ResumesLoading;
