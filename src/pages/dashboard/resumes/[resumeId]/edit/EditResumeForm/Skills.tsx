import { Add, ExpandMore } from "@mui/icons-material";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Chip,
  Divider,
  IconButton,
  InputBase,
  Paper,
} from "@mui/material";
import React, { useRef, useState } from "react";
import { AppDispatch } from "../../../../../../redux/store";
import { useDispatch } from "react-redux";
import { INITIAL_RESUME_STATE } from "../../../../../../constants/INITIAL_RESUME_STATE";
import Snackbar from "../../../../../../animations/notification/Snackbar";
import {
  addSkill,
  removeSkill,
} from "../../../../../../redux/resume/edit/editSlice";

interface SkillsProps {
  skills: typeof INITIAL_RESUME_STATE.skills;
}

const Skills: React.FC<SkillsProps> = ({ skills }) => {
  const dispatch = useDispatch<AppDispatch>();
  const [skillInput, setSkillInput] = useState("");
  const [snackbar, setSnackbar] = useState({
    isOpen: false,
    message: "",
  });
  const skillInputRef = useRef<HTMLInputElement>(null);

  const checkAddSkill = () => {
    if (skillInput === "") {
      setSnackbar({
        isOpen: true,
        message: "Please add a skill",
      });
    } else if (skills.includes(skillInput)) {
      setSnackbar({
        isOpen: true,
        message: "Skill already exists",
      });
    } else {
      dispatch(addSkill(skillInput));
    }

    setSkillInput("");
  };

  // Add skill
  const handleAddSkillOnKeyPress = (
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Enter") {
      checkAddSkill();
    }
  };
  // Add skill
  const handleAddSkillOnClick = () => {
    checkAddSkill();

    (skillInputRef.current?.firstChild as HTMLInputElement)?.focus();
  };

  // Close snackbar
  const handleCloseSnackbar = (_event: any, reason: string) => {
    if (reason === "clickaway") {
      return;
    }
    setSnackbar({
      ...snackbar,
      isOpen: false,
    });
  };

  // Remove skill
  const handleRemoveSkill = (skill: string) => {
    dispatch(removeSkill(skill));
  };

  return (
    <Accordion slotProps={{ heading: { component: "h4" } }}>
      <AccordionSummary
        expandIcon={<ExpandMore />}
        aria-controls="panel2-content"
        id="panel1-header"
        className="accordion-header"
      >
        Skills
      </AccordionSummary>
      <AccordionDetails>
        <Box sx={{ width: 300, margin: "0 auto", textAlign: "center" }}>
          <Paper
            component="div"
            sx={{
              p: "2px 4px",
              display: "flex",
              alignItems: "center",
              width: 400,
            }}
          >
            <InputBase
              sx={{ ml: 1, flex: 1 }}
              ref={skillInputRef}
              placeholder="Type a skill and press Enter"
              value={skillInput}
              onChange={(e) => setSkillInput(e.target.value)}
              onKeyDown={handleAddSkillOnKeyPress}
              inputProps={{ "aria-label": "add a skill" }}
            />
            <Divider sx={{ height: 28, m: 0.5 }} orientation="vertical" />
            <IconButton
              data-testid="add-skill-button"
              color="primary"
              sx={{ p: "10px" }}
              aria-label="directions"
              onClick={handleAddSkillOnClick}
            >
              <Add />
            </IconButton>
          </Paper>
          <Box sx={{ marginTop: 2, display: "flex", flexWrap: "wrap", gap: 1 }}>
            {skills.map((skill) => (
              <Chip
                data-testid="remove-skill-button"
                key={skill}
                label={skill}
                onDelete={() => handleRemoveSkill(skill)}
                color="primary"
              />
            ))}
          </Box>
        </Box>
        <Snackbar
          isOpen={snackbar.isOpen}
          severity="warning"
          message={snackbar.message}
          onClose={handleCloseSnackbar}
        />
      </AccordionDetails>
    </Accordion>
  );
};

export default React.memo(Skills);
