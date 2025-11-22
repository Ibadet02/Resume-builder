import { configureStore } from "@reduxjs/toolkit";
import { render } from "@testing-library/react";
import { Provider } from "react-redux";
import App from "./App";
import authReducer from "./redux/auth/authSlice";
import { MemoryRouter } from "react-router-dom";
import { resumeReducer } from "./redux/rootReducer";


jest.mock("react-redux", () => ({
  ...jest.requireActual("react-redux"),
  useSelector: jest.fn(()=> ({
    theme: {
      currentTheme: "",
    }
  })),
}))

describe("App", () => {
  let store: ReturnType<typeof configureStore>;
  let dispatchMock: jest.SpyInstance;

  beforeEach(() => {
    jest.clearAllMocks();

    store = configureStore({
      reducer: {
        auth: authReducer,
        resume: resumeReducer,
      },
    });

    dispatchMock = jest
      .spyOn(store, "dispatch")
      .mockImplementation((action) => {
        return action;
      });
  });

  afterEach(() => {
    dispatchMock.mockRestore();
  });

  it("renders the App component", () => {
    render(
      <Provider store={store}>
        <MemoryRouter>
          <App />
        </MemoryRouter>
      </Provider>
    );
  });
});
