import { ExpandMore } from "@mui/icons-material";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Button,
  Grid2,
  TextField,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import BasicDatePicker from "../components/BasicDatePicker";
import dayjs, { Dayjs } from "dayjs";
import {
  Education,
  Employment,
} from "../../../../../../redux/resume/resumeTypes";
import { useDispatch } from "react-redux";
import { AppDispatch } from "../../../../../../redux/store";
import React from "react";
import RichRextEditor from "../components/RichRextEditor";
import StyledInstitutionInfo from "./InstitutionInfo.styled";
import {
  addEducationField,
  addEmploymentField,
  removeEducationField,
  removeEmploymentField,
  updateEducationField,
  updateEmploymentField,
} from "../../../../../../redux/resume/edit/editSlice";

export interface InstitutionInfoProps<T extends Education | Employment> {
  institutionType: "employment" | "education";
  data: T[];
}

const InstitutionInfo = <T extends Education | Employment>({
  data,
  institutionType,
}: InstitutionInfoProps<T>) => {
  const dispatch = useDispatch<AppDispatch>();

  const handleFieldChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    id: number
  ) => {
    const { value, name } = e.target;
    if (institutionType === "education") {
      dispatch(
        updateEducationField({ id, field: name as keyof Education, value })
      );
    } else {
      dispatch(
        updateEmploymentField({ id, field: name as keyof Employment, value })
      );
    }
  };

  const handleDateChange = (
    newValue: Dayjs | null,
    id: number,
    field: string
  ) => {
    if (institutionType === "education") {
      dispatch(
        updateEducationField({
          id,
          field: field as keyof Education,
          value: newValue ? newValue.format("YYYY-MM-DD") : null,
        })
      );
    } else {
      dispatch(
        updateEmploymentField({
          id,
          field: field as keyof Employment,
          value: newValue ? newValue.format("YYYY-MM-DD") : null,
        })
      );
    }
  };

  const generateValue = (educationValue: string, employmentValue: string) => {
    return institutionType === "education" ? educationValue : employmentValue;
  };

  const generateNameAndLabel = (
    educationField: string,
    employmentField: string,
    isLabel?: boolean
  ) => {
    const name =
      institutionType === "education" ? educationField : employmentField;

    if (isLabel) {
      return name.charAt(0).toUpperCase() + name.slice(1);
    }

    return name;
  };

  // Add new education field
  const handleAddInstitution = () => {
    if (institutionType === "education") {
      dispatch(addEducationField());
    } else {
      dispatch(addEmploymentField());
    }
  };

  // Remove education field
  const handleRemoveInstitution = (id: number) => {
    if (institutionType === "education") {
      dispatch(removeEducationField({ id }));
    } else {
      dispatch(removeEmploymentField({ id }));
    }
  };

  return (
    <>
      <Accordion>
        <AccordionSummary
          expandIcon={<ExpandMore />}
          aria-controls={`panel3-content`}
          id={`panel3-header`}
          className="accordion-header"
        >
          {institutionType === "education"
            ? "Education details"
            : "Employment details"}
        </AccordionSummary>
        <AccordionDetails>
          {data.map((activity, index) => {
            const currentActivity = activity as any;
            return (
              <StyledInstitutionInfo key={currentActivity.id}>
                <Grid2 container spacing={3} sx={{ flexGrow: 1 }}>
                  <Grid2 size={{ xs: 12, sm: 12 }}>
                    <TextField
                      id="outlined-basic"
                      label={generateNameAndLabel("school", "position", true)}
                      variant="outlined"
                      size="small"
                      fullWidth
                      name={generateNameAndLabel("school", "position")}
                      value={generateValue(
                        currentActivity.school,
                        currentActivity.position
                      )}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        handleFieldChange(e, currentActivity.id)
                      }
                    />
                  </Grid2>
                  <Grid2 size={{ xs: 12, sm: 6 }}>
                    <TextField
                      id="outlined-basic"
                      label={generateNameAndLabel("degree", "company", true)}
                      variant="outlined"
                      size="small"
                      fullWidth
                      name={generateNameAndLabel("degree", "company")}
                      value={generateValue(
                        currentActivity.degree,
                        currentActivity.company
                      )}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        handleFieldChange(e, currentActivity.id)
                      }
                    />
                  </Grid2>
                  <Grid2 size={{ xs: 12, sm: 6 }}>
                    <TextField
                      id="outlined-basic"
                      label={
                        institutionType === "education"
                          ? "Field of study"
                          : "City"
                      }
                      variant="outlined"
                      size="small"
                      fullWidth
                      name={generateNameAndLabel("fieldOfStudy", "city")}
                      value={generateValue(
                        currentActivity.fieldOfStudy,
                        currentActivity.city
                      )}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        handleFieldChange(e, currentActivity.id)
                      }
                    />
                  </Grid2>

                  <Grid2 size={{ xs: 12, sm: 6 }}>
                    <BasicDatePicker
                      value={dayjs(currentActivity.startDate)}
                      label="Start date"
                      id={currentActivity.id}
                      field="startDate"
                      onChange={handleDateChange}
                      data-testid="start-date"
                    />
                  </Grid2>
                  <Grid2 size={{ xs: 12, sm: 6 }}>
                    <BasicDatePicker
                      value={dayjs(currentActivity.endDate)}
                      label="End date"
                      id={currentActivity.id}
                      field="endDate"
                      onChange={handleDateChange}
                    />
                  </Grid2>
                  <Grid2 size={{ xs: 12, sm: 12 }}>
                    <RichRextEditor
                      value={generateValue(
                        currentActivity.description,
                        currentActivity.description
                      )}
                      id={currentActivity.id}
                      instutionType={institutionType}
                    />
                  </Grid2>
                  <Grid2 size={{ xs: 12, sm: 12 }} sx={{ display: "flex" }}>
                    <Button
                      data-testid={`remove-button-${index}`}
                      sx={{ marginLeft: "auto" }}
                      variant="contained"
                      size="small"
                      color="error"
                      startIcon={<DeleteIcon />}
                      onClick={() =>
                        handleRemoveInstitution(currentActivity.id)
                      }
                      disabled={data.length === 1}
                    >
                      Remove
                    </Button>
                  </Grid2>
                </Grid2>
              </StyledInstitutionInfo>
            );
          })}
          <Button
            variant="contained"
            size="small"
            onClick={handleAddInstitution}
          >
            Add
          </Button>
        </AccordionDetails>
      </Accordion>
    </>
  );
};

export default React.memo(InstitutionInfo);
