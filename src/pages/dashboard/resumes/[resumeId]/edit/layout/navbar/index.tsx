import PreviewPanel from "./PreviewPanel";
import { Styles } from "../../../../../../../redux/resume/resumeTypes";
import { Link } from "react-router-dom";
import StyledNavbar from "./index.styled";
import DownloadIcon from "@mui/icons-material/Download";
import { Button } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../../../../../../redux/store";
import { downloadResume } from "../../../../../../../redux/resume/download/actions/downloadResume";
import { memo } from "react";
import { toggleTheme } from "../../../../../../../redux/theme/themeSlice";

interface NavbarProps {
  styles: Styles;
}

const Navbar: React.FC<NavbarProps> = ({ styles }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { loading } = useSelector((state: RootState) => state.resume.download);

  return (
    <StyledNavbar>
      <Link to="/dashboard" className="nav-link">Dashboard</Link>
      <button onClick={() => dispatch(toggleTheme())}>toggle theme</button>
      <div className="tools">
        <PreviewPanel styles={styles} />
        <Button
          color="primary"
          onClick={() => dispatch(downloadResume())}
          loading={loading}
          loadingPosition="start"
          startIcon={<DownloadIcon />}
          variant="contained"
          disabled={loading}
        >
          Download
        </Button>
      </div>
    </StyledNavbar>
  );
};

export default memo(Navbar);
