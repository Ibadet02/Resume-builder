import React from "react";
import StyledToggleTheme from "./ToggleTheme.styled";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../redux/store";
import { toggleTheme } from "../../redux/theme/themeSlice";

const ToggleTheme = () => {
  const theme = useSelector((state: RootState) => state.theme.currentTheme);
  const dispatch = useDispatch();

  const renderIcon = () => {
    if (theme === "light") {
      return <LightModeIcon className="icon" />;
    } else {
      return <DarkModeIcon className="icon" />;
    }
  };

  return (
    <StyledToggleTheme onClick={() => dispatch(toggleTheme())}>
      {renderIcon()}
    </StyledToggleTheme>
  );
};

export default ToggleTheme;
