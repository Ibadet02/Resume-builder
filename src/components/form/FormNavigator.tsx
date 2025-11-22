import React from "react";
import { Link } from "react-router-dom";
import StyledFormNavigator from "./FormNavigator.styled";

interface FormNavigatorProps {
  isSigningUp?: boolean;
}

const FormNavigator: React.FC<FormNavigatorProps> = ({ isSigningUp }) => {
  if (isSigningUp) {
    return (
      <StyledFormNavigator>
        Already have an account?{" "}
        <Link to="/auth/sign-in" className="link">
          Sign In
        </Link>
      </StyledFormNavigator>
    );
  }

  return (
    <StyledFormNavigator>
      Doesn't have an account?{" "}
      <Link to="/auth/sign-up" className="link">
        Sign Up
      </Link>
    </StyledFormNavigator>
  );
};

export default FormNavigator;
