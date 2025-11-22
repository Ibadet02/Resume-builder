import React, { memo } from "react";
import StyledTitle from "./styles/Title.styled";
import { PersonalDetailsProps } from "../../TemplateProps";
import { Email, LocationCity, Person, Phone, Place } from "@mui/icons-material";
import { Link } from "react-router-dom";
import ContactItem from "../../../components/ContactItem";
import getContrastColor from "../../../utils/getContrastColor";
import StyledPersonalDetails from "./PersonalDetails.styled";

const PersonalDetails: React.FC<PersonalDetailsProps> = ({
  personalDetails,
  color,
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
  const contrastColor = getContrastColor(color as string);

  return (
    <StyledPersonalDetails color={contrastColor}>
      {firstName && (
        <StyledTitle color={contrastColor}>{firstName}</StyledTitle>
      )}
      <ul className="contact-list">
        {(firstName || lastName) && (
          <ContactItem icon={<Person />}>
            {firstName} {lastName}
          </ContactItem>
        )}
        {headline && <ContactItem icon={<Person />}>{headline}</ContactItem>}
        {email && (
          <ContactItem icon={<Email />}>
            <Link to={`mailto:${email}`} className="contact-link">
              {email}
            </Link>
          </ContactItem>
        )}
        {phone && <ContactItem icon={<Phone />}>{phone}</ContactItem>}
        {address && <ContactItem icon={<Place />}>{address}</ContactItem>}
        {(postCode || city) && (
          <ContactItem icon={<LocationCity />}>
            {[postCode, city].filter(Boolean).join(" ")}
          </ContactItem>
        )}
      </ul>
    </StyledPersonalDetails>
  );
};

export default memo(PersonalDetails);
