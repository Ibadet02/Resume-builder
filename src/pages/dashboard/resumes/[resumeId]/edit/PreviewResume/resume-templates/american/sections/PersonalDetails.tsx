import React, { memo } from "react";
import { Email, LocationCity, Phone, Place } from "@mui/icons-material";
import { Link } from "react-router-dom";
import { PersonalDetailsProps } from "../../TemplateProps";
import ContactItem from "../../../components/ContactItem";
import StyledPersonalDetails from "./PersonalDetails.styled";

const PersonalDetails: React.FC<PersonalDetailsProps> = ({
  personalDetails,
}) => {
  const {
    firstName,
    lastName,
    headline,
    email,
    phone,
    address,
    postCode,
    city,
  } = personalDetails;

  return (
    <StyledPersonalDetails>
      <div className="details-heading">
        {(firstName || lastName) && (
          <h1 className="name">
            {firstName} {lastName}
          </h1>
        )}
        {headline && <p className="headline">{headline}</p>}
      </div>
      <ul className="contact-list">
        {phone && (
          <ContactItem icon={<Phone />} color="#000">
            {phone}
          </ContactItem>
        )}
        {email && (
          <ContactItem icon={<Email />} color="#000">
            <Link to={`mailto:${email}`} className="contact-link">
              {email}
            </Link>
          </ContactItem>
        )}
        {address && (
          <ContactItem icon={<Place />} color="#000">
            {address}
          </ContactItem>
        )}
        {(city || postCode) && (
          <ContactItem icon={<LocationCity />} color="#000">
            {[postCode, city].filter(Boolean).join(" ")}
          </ContactItem>
        )}
      </ul>
    </StyledPersonalDetails>
  );
};

export default memo(PersonalDetails);
