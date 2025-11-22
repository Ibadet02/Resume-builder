import { configureStore } from "@reduxjs/toolkit";
import { INITIAL_RESUME_STATE } from "../../../../../../../constants/INITIAL_RESUME_STATE";
import {
  EditState,
  Styles,
} from "../../../../../../../redux/resume/resumeTypes";
import { Provider } from "react-redux";
import PreviewPanel from "./PreviewPanel";
import { fireEvent, render, screen } from "@testing-library/react";
import editReducer, {
  updateStyles,
} from "../../../../../../../redux/resume/edit/editSlice";

const createTestStore = () => {
  return configureStore({
    reducer: {
      edit: editReducer,
    },
    preloadedState: {
      edit: {
        activeResume: {
          resumeState: {
            styles: INITIAL_RESUME_STATE.styles,
          },
        },
        loading: false,
        error: null,
      } as EditState,
    },
  });
};

describe("PreviewPanel", () => {
  let store: ReturnType<typeof createTestStore>;

  const getStylesState = () => {
    return (
      store.getState().edit.activeResume?.resumeState.styles || ({} as Styles)
    );
  };

  beforeEach(() => {
    store = createTestStore();

    jest.spyOn(store, "dispatch");
  });

  const renderComponent = () => {
    render(
      <Provider store={store}>
        <PreviewPanel styles={getStylesState()} />
      </Provider>
    );
  };

  it("should render the PreviewPanel component", () => {
    renderComponent();

    expect(screen.getByText("American")).toBeInTheDocument();
  });

  it("should dispatch updateStyles action when template select is changed", () => {
    renderComponent();

    const templateSelect = screen.getByTestId("template-select");

    expect(templateSelect).toBeInTheDocument();

    fireEvent.change(templateSelect, {
      target: { value: "Modern" },
    });

    expect(store.dispatch).toHaveBeenCalledWith(
      updateStyles({ field: "template", value: "Modern" })
    );
    expect(getStylesState().template).toBe("Modern");
  });
});
