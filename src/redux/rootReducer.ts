import { combineReducers } from "@reduxjs/toolkit";
import authReducer from "./auth/authSlice";
import listReducer from "./resume/list/listSlice";
import editReducer from "./resume/edit/editSlice";
import downloadReducer from "./resume/download/downloadSlice";
import themeReducer from "./theme/themeSlice";

export const resumeReducer = combineReducers({
  list: listReducer,
  edit: editReducer,
  download: downloadReducer,
});

const rootReducer = combineReducers({
  auth: authReducer,
  resume: resumeReducer,
  theme: themeReducer,
});

export default rootReducer;
