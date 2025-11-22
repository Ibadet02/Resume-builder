import { createAsyncThunk } from "@reduxjs/toolkit";
import html2pdf from "html2pdf.js";

export const downloadResume = createAsyncThunk(
  "resumes/downloadResume",
  async (_, { rejectWithValue }) => {
    try {
      const resumeElement = document.getElementById("resume-preview");

      if (!resumeElement) {
        return rejectWithValue("Resume element not found!");
      }

      await html2pdf()
        .set({
          filename: "resume.pdf",
          image: { type: "jpeg", quality: 0.98 },
          html2canvas: { scale: 2 },
          jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
        })
        .from(resumeElement)
        .save();

      return "Download successful!";
    } catch (error) {
      return rejectWithValue(`Failed to download resume: ${error}`);
    }
  }
);