import { Alert } from "@mui/material";
import SnackbarComponent from "@mui/material/Snackbar";

interface SnackbarProps {
  isOpen: boolean;
  message: string;
  severity: "error" | "warning" | "info" | "success";
  onClose: (_event: any, reason: string) => void;
}

const Snackbar: React.FC<SnackbarProps> = ({
  isOpen,
  severity,
  message,
  onClose,
}) => (
  <SnackbarComponent
    open={isOpen}
    autoHideDuration={1000}
    message={<Alert severity={severity}>{message}</Alert>}
    onClose={onClose}
    anchorOrigin={{ vertical: "top", horizontal: "center" }}
    sx={{
      "& .MuiSnackbarContent-root": {
        backgroundColor: "transparent",
        boxShadow: "none",
        padding: 0,
      },
    }}
  ></SnackbarComponent>
);

export default Snackbar;
