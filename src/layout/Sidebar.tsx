import { NavLink } from "react-router-dom";
import Button from "@mui/material/Button";
import ExitToAppIcon from "@mui/icons-material/ExitToApp";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../redux/store";
import { signOut } from "../redux/auth/actions/signOut";
import StyledSidebar from "./Sidebar.styled";
import ToggleTheme from "../components/button/ToggleTheme";

const Sidebar = () => {
  const { loading, error } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch<AppDispatch>();
  
  const handleLogOut = async () => {
    await dispatch(signOut());
  };

  if (loading) {
    return <div>Loading</div>;
  }

  if (error) {
    return <div>Error Message</div>;
  }

  return (
    <StyledSidebar>
      <NavLink to="/" className="nav-link">
        Home
      </NavLink>
      <NavLink to="/dashboard" end className="nav-link">
        Dashboard
      </NavLink>
      <NavLink to="/dashboard/resumes" className="nav-link">
        Resumes
      </NavLink>
      <ToggleTheme />
      <Button
        startIcon={<ExitToAppIcon />}
        onClick={handleLogOut}
        variant="contained"
        color="error"
        className="button"
      >
        Sign Out
      </Button>
    </StyledSidebar>
  );
};

export default Sidebar;
