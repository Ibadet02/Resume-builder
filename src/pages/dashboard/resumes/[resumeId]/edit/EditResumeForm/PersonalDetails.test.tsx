import { EditState } from "../../../../../../redux/resume/resumeTypes";
import { configureStore } from "@reduxjs/toolkit";

import PersonalDetails, { PersonalDetailsProps } from "./PersonalDetails";
import { Provider } from "react-redux";
import { fireEvent, render, screen } from "@testing-library/react";
import editReducer, {
  updateField,
} from "../../../../../../redux/resume/edit/editSlice";

const mockPersonalDetails: PersonalDetailsProps = {
  firstName: "John",
  lastName: "Doe",
  address: "Vasarhelyi Pal utca",
  email: "johndoe@gmail.com",
  phone: "+364528967",
  postCode: "1234",
  city: "Budapest",
};

const createTestStore = () =>
  configureStore({
    reducer: {
      edit: editReducer,
    },
    preloadedState: {
      edit: {
        activeResume: {
          resumeState: {
            ...mockPersonalDetails,
          },
        },
        loading: false,
        error: null,
      } as EditState,
    },
  });

describe("PersonalDetails", () => {
  let store: ReturnType<typeof createTestStore>;

  const getPersonalDetailsState = () => {
    const resumeState = store.getState().edit.activeResume?.resumeState;

    if (!resumeState) {
      return {} as PersonalDetailsProps;
    }

    const { firstName, lastName, address, email, phone, postCode, city } =
      resumeState;

    return { firstName, lastName, address, email, phone, postCode, city };
  };

  beforeEach(() => {
    store = createTestStore();

    jest.spyOn(store, "dispatch");
  });

  const renderComponent = () => {
    render(
      <Provider store={store}>
        <PersonalDetails {...getPersonalDetailsState()} />
      </Provider>
    );
  };

  it("should render with the correct personal details data", async () => {
    renderComponent();

    expect(screen.getByText(/Personal Details/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/First name/i)).toHaveValue(
      mockPersonalDetails.firstName
    );
    expect(screen.getByLabelText(/Family name/i)).toHaveValue(
      mockPersonalDetails.lastName
    );
    expect(screen.getByLabelText(/Email address/i)).toHaveValue(
      mockPersonalDetails.email
    );
    expect(screen.getByLabelText(/Phone number/i)).toHaveValue(
      mockPersonalDetails.phone
    );
    expect(screen.getByLabelText(/Address/)).toHaveValue(
      mockPersonalDetails.address
    );
    expect(screen.getByLabelText(/Post code/i)).toHaveValue(
      mockPersonalDetails.postCode
    );
    expect(screen.getByLabelText(/City/i)).toHaveValue(
      mockPersonalDetails.city
    );
  });

  it("should dispatch updateField action when typing to the input fields", () => {
    renderComponent();

    const firstNameInput = screen.getByLabelText(/First name/i);
    const lastNameInput = screen.getByLabelText(/Family name/i);
    const emailInput = screen.getByLabelText(/Email address/i);
    const phoneInput = screen.getByLabelText(/Phone number/i);
    const addressInput = screen.getByLabelText(/Address/);
    const postCodeInput = screen.getByLabelText(/Post code/i);
    const cityInput = screen.getByLabelText(/City/i);

    fireEvent.change(firstNameInput, { target: { value: "Jane" } });
    fireEvent.change(lastNameInput, { target: { value: "Smith" } });
    fireEvent.change(emailInput, { target: { value: "jane@gmail.com" } });
    fireEvent.change(phoneInput, { target: { value: "+36301234567" } });
    fireEvent.change(addressInput, { target: { value: "Kossuth Lajos utca" } });
    fireEvent.change(postCodeInput, { target: { value: "4321" } });
    fireEvent.change(cityInput, { target: { value: "Debrecen" } });

    expect(store.dispatch).toHaveBeenCalledTimes(7);
    const dispatchedActions = store.dispatch as jest.MockedFunction<
      typeof store.dispatch
    >;

    expect(dispatchedActions).toHaveBeenCalledWith(
      updateField({ field: "firstName", value: "Jane" })
    );
    expect(dispatchedActions).toHaveBeenCalledWith(
      updateField({ field: "lastName", value: "Smith" })
    );
    expect(dispatchedActions).toHaveBeenCalledWith(
      updateField({ field: "email", value: "jane@gmail.com" })
    );
    expect(dispatchedActions).toHaveBeenCalledWith(
      updateField({ field: "phone", value: "+36301234567" })
    );
    expect(dispatchedActions).toHaveBeenCalledWith(
      updateField({ field: "address", value: "Kossuth Lajos utca" })
    );
    expect(dispatchedActions).toHaveBeenCalledWith(
      updateField({ field: "postCode", value: "4321" })
    );
    expect(dispatchedActions).toHaveBeenCalledWith(
      updateField({ field: "city", value: "Debrecen" })
    );
  });
});
