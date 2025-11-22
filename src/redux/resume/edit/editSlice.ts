import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import {
  EditState,
  Education,
  Employment,
  Language,
  Resume,
  Styles,
} from "../resumeTypes";
import { fetchResumeById } from "./actions/fetchResumeById";
import { INITIAL_RESUME_STATE } from "../../../constants/INITIAL_RESUME_STATE";
import { saveActiveResume } from "./actions/saveActiveResume";

const initialState: EditState = {
  activeResume: null,
  loading: false,
  error: null,
};

const generateNewId = (arr: any[]) => {
  return arr[arr.length - 1].id + 1;
};

const removeElementById = (arr: any[], id: number) => {
  if (arr.length > 1) {
    return arr.filter((item) => item.id !== id);
  }

  return arr;
};

const editSlice = createSlice({
  name: "edit",
  initialState,
  reducers: {
    setActiveResume: (state, action: PayloadAction<Resume>) => {
      state.activeResume = action.payload;
    },
    clearActiveResume: (state) => {
      state.activeResume = null;
    },
    updateField: (
      state,
      action: PayloadAction<{
        field: keyof typeof INITIAL_RESUME_STATE;
        value: any;
      }>
    ) => {
      if (state.activeResume) {
        const { field, value } = action.payload;
        state.activeResume.resumeState[field] = value;
      }
    },
    updateEducationField: (
      state,
      action: PayloadAction<{ id: number; field: keyof Education; value: any }>
    ) => {
      if (state.activeResume) {
        const { id, field, value } = action.payload;
        state.activeResume.resumeState.education =
          state.activeResume.resumeState.education.map((edu) =>
            edu.id === id ? { ...edu, [field]: value } : edu
          );
      }
    },
    addEducationField: (state) => {
      if (state.activeResume) {
        const newId = generateNewId(state.activeResume.resumeState.education);

        state.activeResume.resumeState.education.push({
          id: newId,
          school: "",
          degree: "",
          fieldOfStudy: "",
          startDate: "",
          endDate: "",
          description: "",
        });
      }
    },
    removeEducationField: (state, action: PayloadAction<{ id: number }>) => {
      if (state.activeResume) {
        const { id } = action.payload;
        state.activeResume.resumeState.education = removeElementById(
          state.activeResume.resumeState.education,
          id
        );
      }
    },
    updateEmploymentField: (
      state,
      action: PayloadAction<{ id: number; field: keyof Employment; value: any }>
    ) => {
      if (state.activeResume) {
        const { id, field, value } = action.payload;
        state.activeResume.resumeState.employment =
          state.activeResume.resumeState.employment.map((emp) =>
            emp.id === id ? { ...emp, [field]: value } : emp
          );
      }
    },
    addEmploymentField: (state) => {
      if (state.activeResume) {
        const newId = generateNewId(state.activeResume.resumeState.employment);

        state.activeResume.resumeState.employment.push({
          id: newId,
          company: "",
          position: "",
          city: "",
          startDate: "",
          endDate: "",
          description: "",
        });
      }
    },
    removeEmploymentField: (state, action: PayloadAction<{ id: number }>) => {
      if (state.activeResume) {
        const { id } = action.payload;
        state.activeResume.resumeState.employment = removeElementById(
          state.activeResume.resumeState.employment,
          id
        );
      }
    },
    updateStyles: (
      state,
      action: PayloadAction<{
        field: keyof Styles;
        value: any;
      }>
    ) => {
      if (state.activeResume) {
        const { field, value } = action.payload;
        state.activeResume.resumeState.styles[field] = value;
      }
    },
    addSkill: (state, action: PayloadAction<string>) => {
      if (state.activeResume) {
        state.activeResume.resumeState.skills.push(action.payload);
      }
    },
    removeSkill: (state, action: PayloadAction<string>) => {
      if (state.activeResume) {
        state.activeResume.resumeState.skills =
          state.activeResume.resumeState.skills.filter(
            (skill) => skill !== action.payload
          );
      }
    },
    updateLanguage: (
      state,
      action: PayloadAction<{
        id: number;
        field: keyof Language;
        value: string | number;
      }>
    ) => {
      if (state.activeResume) {
        const { id, field, value } = action.payload;
        state.activeResume.resumeState.languages =
          state.activeResume.resumeState.languages.map((lang) =>
            lang.id === id ? { ...lang, [field]: value } : lang
          );
      }
    },
    addLanguage: (state) => {
      if (state.activeResume) {
        const newId = generateNewId(state.activeResume.resumeState.languages);

        state.activeResume.resumeState.languages.push({
          id: newId,
          language: "",
          level: 0,
        });
      }
    },
    removeLanguage: (state, action: PayloadAction<{ id: number }>) => {
      if (state.activeResume) {
        const { id } = action.payload;
        state.activeResume.resumeState.languages = removeElementById(
          state.activeResume.resumeState.languages,
          id
        );
      }
    },
  },
  extraReducers(builder) {
    builder

      // Fetch resume by id
      .addCase(fetchResumeById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchResumeById.fulfilled, (state, action) => {
        state.loading = false;
        state.activeResume = action.payload;
      })
      .addCase(fetchResumeById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // Save active resume
      .addCase(saveActiveResume.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(saveActiveResume.fulfilled, (state) => {
        state.loading = false;
        state.error = null;
      })
      .addCase(saveActiveResume.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default editSlice.reducer;
export const {
  setActiveResume,
  clearActiveResume,
  updateField,
  updateEducationField,
  addEducationField,
  removeEducationField,
  updateEmploymentField,
  addEmploymentField,
  removeEmploymentField,
  updateStyles,
  addSkill,
  removeSkill,
  updateLanguage,
  addLanguage,
  removeLanguage,
} = editSlice.actions;
