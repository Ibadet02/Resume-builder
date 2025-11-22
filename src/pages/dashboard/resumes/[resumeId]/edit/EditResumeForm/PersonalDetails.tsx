import { ExpandMore } from "@mui/icons-material";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Grid2,
  TextField,
} from "@mui/material";
import React from "react";
import { useDispatch } from "react-redux";
import { AppDispatch } from "../../../../../../redux/store";
import { INITIAL_RESUME_STATE } from "../../../../../../constants/INITIAL_RESUME_STATE";
import { updateField } from "../../../../../../redux/resume/edit/editSlice";

export interface PersonalDetailsProps {
  firstName: string;
  lastName: string;
  address: string;
  email: string;
  phone: string;
  postCode: string;
  city: string;
}

const PersonalDetails: React.FC<PersonalDetailsProps> = ({
  firstName,
  lastName,
  address,
  email,
  phone,
  postCode,
  city,
}) => {
  const dispatch = useDispatch<AppDispatch>();

  // Update generic field
  const handleFieldChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    dispatch(
      updateField({ field: name as keyof typeof INITIAL_RESUME_STATE, value })
    );
  };

  return (
    <Accordion slotProps={{ heading: { component: "h4" } }}>
      <AccordionSummary
        expandIcon={<ExpandMore />}
        aria-controls="panel1-content"
        id="panel1-header"
        className="accordion-header"
      >
        Personal Details
      </AccordionSummary>
      <AccordionDetails>
        <Grid2 container spacing={3} sx={{ flexGrow: 1 }}>
          {/* First Row */}
          <Grid2 size={{ xs: 12, sm: 6 }}>
            <TextField
              // id="first-name"
              label="First name"
              type="text"
              variant="outlined"
              size="small"
              name="firstName"
              value={firstName}
              onChange={handleFieldChange}
              fullWidth
            />
          </Grid2>
          <Grid2 size={{ xs: 12, sm: 6 }}>
            <TextField
              // id="family-name"
              label="Family name"
              type="text"
              variant="outlined"
              size="small"
              name="lastName"
              value={lastName}
              onChange={handleFieldChange}
              fullWidth
            />
          </Grid2>

          {/* Second Row */}
          <Grid2 size={{ xs: 12, sm: 6 }}>
            <TextField
              // id="email-address"
              label="Email address"
              type="email"
              variant="outlined"
              size="small"
              name="email"
              value={email}
              onChange={handleFieldChange}
              fullWidth
            />
          </Grid2>
          <Grid2 size={{ xs: 12, sm: 6 }}>
            <TextField
              // id="phone-number"
              label="Phone number"
              type="tel"
              variant="outlined"
              size="small"
              name="phone"
              value={phone}
              onChange={handleFieldChange}
              fullWidth
            />
          </Grid2>

          {/* Third Row */}
          <Grid2 size={{ xs: 12, sm: 6 }}>
            <TextField
              // id="address"
              label="Address"
              type="text"
              variant="outlined"
              size="small"
              name="address"
              value={address}
              onChange={handleFieldChange}
              fullWidth
            />
          </Grid2>
          <Grid2 size={{ xs: 12, sm: 6 }}>
            <TextField
              // id="post-code"
              label="Post code"
              type="text"
              variant="outlined"
              size="small"
              name="postCode"
              value={postCode}
              onChange={handleFieldChange}
              fullWidth
            />
          </Grid2>

          {/* Fourth Row */}
          <Grid2 size={{ xs: 6 }}>
            <TextField
              // id="city"
              label="City"
              variant="outlined"
              size="small"
              name="city"
              value={city}
              onChange={handleFieldChange}
              fullWidth
            />
          </Grid2>
        </Grid2>
      </AccordionDetails>
    </Accordion>
  );
};

export default React.memo(PersonalDetails);
