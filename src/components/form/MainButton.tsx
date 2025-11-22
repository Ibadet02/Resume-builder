import React from "react";
import StyledMainButton from "./MainButton.styled";

interface MainButtonProps {
  text: string;
  isDisabled?: boolean;
}

const MainButton: React.FC<MainButtonProps> = ({ text, isDisabled }) => {
  return <StyledMainButton disabled={isDisabled}>{text}</StyledMainButton>;
};

export default MainButton;
