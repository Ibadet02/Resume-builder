import { ExpandMore } from "@mui/icons-material";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
  Slider,
  TextField,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { useDispatch } from "react-redux";
import { AppDispatch } from "../../../../../../redux/store";
import { Language } from "../../../../../../redux/resume/resumeTypes";
import React from "react";
import {
  addLanguage,
  removeLanguage,
  updateLanguage,
} from "../../../../../../redux/resume/edit/editSlice";

interface LanguageInfoProps {
  languages: Language[];
}

const LanguageInfo: React.FC<LanguageInfoProps> = ({ languages }) => {
  const dispatch = useDispatch<AppDispatch>();

  const generateSliderText = (value: number) => {
    if (value === 0) {
      return "Make a choice";
    }
    if (value === 1) {
      return "Beginner";
    }
    if (value === 2) {
      return "Intermediate";
    }
    if (value === 3) {
      return "Fluent";
    }

    return "Native";
  };

  const handleLanguageChange = (
    e: React.ChangeEvent<HTMLInputElement> | (Event | React.SyntheticEvent),
    id: number
  ): void => {
    const { value, name } = e.target as HTMLInputElement;

    dispatch(
      updateLanguage({
        id,
        field: name as keyof Language,
        value: name === "level" ? Number(value) : value, // Convert to number only if name is "level"
      })
    );
  };

  const handleAddLanguage = () => {
    dispatch(addLanguage());
  };

  const handleRemoveLanguage = (id: number) => {
    dispatch(removeLanguage({ id }));
  };

  return (
    <Accordion slotProps={{ heading: { component: "h4" } }}>
      <AccordionSummary
        expandIcon={<ExpandMore />}
        aria-controls="panel1-content"
        id="panel1-header"
        className="accordion-header"
      >
        Languages
      </AccordionSummary>
      <AccordionDetails>
        {languages.map((languageObj) => {
          return (
            <div key={languageObj.id}>
              <Box
                display={"flex"}
                flexDirection={"column"}
                gap={4}
                width={400}
                margin="1rem auto"
                textAlign="center"
                border={1}
                borderColor={"#ccc"}
                borderRadius={2}
                padding={2}
                boxShadow={1}
              >
                <TextField
                  id="outlined-basic"
                  label="Language"
                  variant="outlined"
                  size="small"
                  name="language"
                  value={languageObj.language}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    handleLanguageChange(e, languageObj.id)
                  }
                  fullWidth
                />
                <div
                  style={{ display: "flex", alignItems: "center", gap: "1rem" }}
                >
                  <Slider
                    sx={{ flex: "0 0 70%" }}
                    aria-label="Small steps"
                    defaultValue={0}
                    step={1}
                    min={0}
                    max={4}
                    name="level"
                    value={languageObj.level}
                    getAriaValueText={generateSliderText}
                    onChange={(e: Event | React.SyntheticEvent) =>
                      handleLanguageChange(e, languageObj.id)
                    }
                    valueLabelDisplay="auto"
                    size="medium"
                  />
                  <span className="language-level" style={{ flex: "1" }}>
                    {generateSliderText(languageObj.level)}
                  </span>
                </div>

                <Button
                  sx={{ marginLeft: "auto" }}
                  className="remove-button"
                  variant="contained"
                  size="small"
                  color="error"
                  startIcon={<DeleteIcon />}
                  disabled={languages.length === 1}
                  onClick={() => handleRemoveLanguage(languageObj.id)}
                >
                  Remove
                </Button>
              </Box>
            </div>
          );
        })}
        <Button
          sx={{ marginLeft: "auto" }}
          variant="contained"
          size="small"
          onClick={handleAddLanguage}
        >
          Add language
        </Button>
      </AccordionDetails>
    </Accordion>
  );
};

export default React.memo(LanguageInfo);
