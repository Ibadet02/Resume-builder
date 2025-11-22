import { useState } from "react";
import { act } from "@testing-library/react";
import FormGroup from "../../../components/form/FormGroup";
import FormNavigator from "../../../components/form/FormNavigator";
import MainButton from "../../../components/form/MainButton";
import StyledAuthForm from "../../../styles/form/StyledAuthForm";
import StyledAuthPage from "../../../styles/form/StyledAuthPage";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../../redux/store";
import { SignupPayload } from "../../../redux/auth/authTypes";
import { useNavigate } from "react-router-dom";
import { INITIAL_SIGNUP_FORM_DATA } from "../../../constants/INITIAL_FORM_DATA";
import { signUp } from "../../../redux/auth/actions/signUp";

const SignUpPage = () => {
  const [formData, setFormData] = useState(INITIAL_SIGNUP_FORM_DATA);
  const { loading, error } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const { firstName, lastName, email, password } = formData;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [id]: value,
    }));
  };

  const handleSignUp = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const signupPayload: SignupPayload = {
      email,
      password,
      additionalData: { firstName, lastName },
    };

    await dispatch(signUp(signupPayload));

    act(() => {
      navigate("/");
      setFormData(INITIAL_SIGNUP_FORM_DATA);
    });
  };

  if (error) {
    return <div>Error message</div>;
  }

  return (
    <StyledAuthPage>
      <StyledAuthForm role="form" action="" onSubmit={handleSignUp}>
        <FormGroup
          label="First Name"
          type="text"
          id="firstName"
          handleChange={handleInputChange}
          value={firstName}
        />
        <FormGroup
          label="Last Name"
          type="text"
          id="lastName"
          handleChange={handleInputChange}
          value={lastName}
        />
        <FormGroup
          label="Email"
          type="email"
          id="email"
          handleChange={handleInputChange}
          value={email}
        />
        <FormGroup
          label="Password"
          type="password"
          id="password"
          handleChange={handleInputChange}
          value={password}
        />
        <MainButton isDisabled={loading} text="Sign Up" />
        <FormNavigator isSigningUp />
      </StyledAuthForm>
    </StyledAuthPage>
  );
};

export default SignUpPage;
