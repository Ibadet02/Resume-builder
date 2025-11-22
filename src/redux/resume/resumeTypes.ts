import { INITIAL_RESUME_STATE } from "../../constants/INITIAL_RESUME_STATE";

export type Education = (typeof INITIAL_RESUME_STATE.education)[0];

export type Employment = (typeof INITIAL_RESUME_STATE.employment)[0];

export type Styles = typeof INITIAL_RESUME_STATE.styles;

export type Language = (typeof INITIAL_RESUME_STATE.languages)[0];

export type Resume = {
  id: string;
  userId: string;
  name: string;
  resumeState: typeof INITIAL_RESUME_STATE;
};

export interface ResumesState {
  resumes: Resume[];
  activeResume: Resume | null;
  loading: boolean;
  error: string | null;
  download: {
    loading: boolean;
    error: string | null;
    success: boolean;
  };
}

export interface ListState {
  list: Resume[];
  loading: boolean;
  error: string | null;
}

export interface EditState {
  activeResume: Resume | null;
  loading: boolean;
  error: string | null;
}

export interface DownloadState {
  loading: boolean;
  error: string | null;
  success: boolean;
}
