import React from "react";
import StyledContactItem from "./ContactItem.styled";

interface ContactInfoProps {
  color?: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}

const ContactItem: React.FC<ContactInfoProps> = ({ color, icon, children }) => {
  return (
    <StyledContactItem color={color} data-testid="contact-item">
      {icon}
     {children}
    </StyledContactItem>
  );
};

export default ContactItem;
