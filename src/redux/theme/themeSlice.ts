import { createSlice } from "@reduxjs/toolkit";
import { ThemeMode, ThemeState } from "./themeTypes";

const initialState: ThemeState = {
  currentTheme: (localStorage.getItem("theme") as ThemeMode) || "light",
};

const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    toggleTheme(state) {
      state.currentTheme = state.currentTheme === "light" ? "dark" : "light";
      localStorage.setItem("theme", state.currentTheme);
    },
  },
});

export const { toggleTheme } = themeSlice.actions;
export default themeSlice.reducer;
