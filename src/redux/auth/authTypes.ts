import { INITIAL_SIGNIN_FORM_DATA } from "../../constants/INITIAL_FORM_DATA";

export interface SignupPayload {
  email: string;
  password: string;
  additionalData: {
    firstName: string;
    lastName: string;
  };
}

export type SigninPayload = typeof INITIAL_SIGNIN_FORM_DATA;

export interface SignUpUser {
  email: string;
  firstName: string;
  lastName: string;
  uid: string;
}

export interface SigninUser {
  email: string;
  uid: string;
}

export interface AuthState {
  user: null | SigninUser | SignUpUser;
  loading: boolean;
  error: null | string;
}
