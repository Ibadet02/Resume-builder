import { matchPath, Outlet, useLocation } from "react-router-dom";
import Sidebar from "./layout/Sidebar";
import StyledApp from "./App.styled";
import { ThemeProvider } from "styled-components";
import { useSelector } from "react-redux";
import { RootState } from "./redux/store";
import lightTheme from "./constants/theme/lightTheme";
import darkTheme from "./constants/theme/darkTheme";
import GlobalStyle from "./GlobalStyle";

function App() {
  const currentTheme = useSelector(
    (state: RootState) => state.theme.currentTheme
  );
  const theme = currentTheme === "light" ? lightTheme : darkTheme;
  const location = useLocation();

  const hideSidebarRoutes = ["/dashboard/resumes/:resumeId/edit"];

  const shouldHideSidebar = hideSidebarRoutes.some((route) =>
    matchPath(route, location.pathname)
  );

  return (
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <StyledApp>
        {!shouldHideSidebar && <Sidebar />}
        <Outlet />
      </StyledApp>
    </ThemeProvider>
  );
}

export default App;
