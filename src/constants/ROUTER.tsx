import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import ProtectedRoute from "../HOCs/ProtectedRoute";
import { Dashboard, Home } from "@mui/icons-material";
import ResumesPage from "../pages/dashboard/resumes";
import EditResumePage from "../pages/dashboard/resumes/[resumeId]/edit";
import SignInPage from "../pages/auth/sign-in";
import SignUpPage from "../pages/auth/sign-up";
const ROUTER = createBrowserRouter([
  {
    element: <App />,
    children: [
      {
        path: "/",
        element: (
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        ),
      },
      {
        path: "/dashboard",
        element: (
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        ),
      },
      {
        path: "/dashboard/resumes",
        element: (
          <ProtectedRoute>
            <ResumesPage />
          </ProtectedRoute>
        ),
      },
      {
        path: "/dashboard/resumes/:resumeId/edit",
        element: (
          <ProtectedRoute>
            <EditResumePage />
          </ProtectedRoute>
        ),
      },
    ],
  },
  {
    path: "/auth/sign-in",
    element: <SignInPage />,
  },
  {
    path: "/auth/sign-up",
    element: <SignUpPage />,
  },
]);

export default ROUTER;
