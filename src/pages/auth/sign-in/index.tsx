import { useState } from "react";
import FormGroup from "../../../components/form/FormGroup";
import FormNavigator from "../../../components/form/FormNavigator";
import MainButton from "../../../components/form/MainButton";
import StyledAuthForm from "../../../styles/form/StyledAuthForm";
import StyledAuthPage from "../../../styles/form/StyledAuthPage";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../../redux/store";
import { useNavigate } from "react-router-dom";
import { INITIAL_SIGNIN_FORM_DATA } from "../../../constants/INITIAL_FORM_DATA";
import { signIn } from "../../../redux/auth/actions/signIn";


const SignInPage = () => {
  const [formData, setFormData] = useState(INITIAL_SIGNIN_FORM_DATA);
  const { loading, error } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  // console.log('signIn',signIn({email: '2323', password: '12'}))

  const { email, password } = formData;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [id]: value,
    }));
  };
  const handleSignIn = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await dispatch(signIn({ email, password }));
    navigate("/");
  };

  if (error) {
    return <div>Error Message</div>;
  }

  return (
    <StyledAuthPage>
      <StyledAuthForm role="form" action="" onSubmit={handleSignIn}>
        <FormGroup
          label="Email"
          type="email"
          id="email"
          placeholder="Enter your email"
          value={email}
          handleChange={handleInputChange}
        />
        <FormGroup
          label="Password"
          type="password"
          id="password"
          placeholder="Enter your password"
          value={password}
          handleChange={handleInputChange}
        />
        <MainButton text="Sign In" isDisabled={loading} />
        <FormNavigator />
      </StyledAuthForm>
    </StyledAuthPage>
  );
};

export default SignInPage;
