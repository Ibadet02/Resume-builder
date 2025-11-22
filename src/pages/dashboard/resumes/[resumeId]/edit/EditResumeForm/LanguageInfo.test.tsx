import { fireEvent, render, screen } from "@testing-library/react";
import LanguageInfo from "./LanguageInfo";
import {
  EditState,
  Language,
} from "../../../../../../redux/resume/resumeTypes";

import { configureStore } from "@reduxjs/toolkit";
import editReducer, {
  updateLanguage,
} from "../../../../../../redux/resume/edit/editSlice";
import { Provider } from "react-redux";

const mockLanguages: Language[] = [{ id: 0, language: "English", level: 2 }];

const createTestStore = () =>
  configureStore({
    reducer: {
      edit: editReducer,
    },
    preloadedState: {
      edit: {
        activeResume: {
          resumeState: {
            languages: mockLanguages,
          },
        },
        loading: false,
        error: null,
      } as EditState,
    },
  });

describe("LanguageInfo", () => {
  let store: ReturnType<typeof createTestStore>;

  const getLanguagesState = () =>
    store.getState().edit.activeResume?.resumeState.languages as Language[];

  beforeEach(() => {
    store = createTestStore();

    jest.spyOn(store, "dispatch");
  });

  const renderComponent = () =>
    render(
      <Provider store={store}>
        <LanguageInfo languages={getLanguagesState()} />
      </Provider>
    );

  it("should render with the correct language data", () => {
    renderComponent();

    expect(screen.getByText("Languages")).toBeInTheDocument();
    expect(screen.getByLabelText("Language")).toHaveValue(
      mockLanguages[0].language
    );
    expect(screen.getByText("Intermediate")).toBeInTheDocument();
    expect(screen.getByText("Remove")).toBeDisabled();
  });

  it("should dispatch addLanguage action when Add language button is clicked", () => {
    renderComponent();

    const addButton = screen.getByText(/Add language/i);

    fireEvent.click(addButton);

    const languagesState = getLanguagesState();

    expect(languagesState.length).toBe(2);
  });

  it("should dispatch removeLanguage action when Remove button is clicked", () => {
    renderComponent();

    const removeButton = screen.getByText(/Remove/i);

    fireEvent.click(removeButton);

    const languagesState = getLanguagesState();

    expect(languagesState.length).toBe(1);
  });

  it("should dispatch updateLanguage action when typing in the language field", () => {
    renderComponent();

    const input = screen.getByLabelText("Language");

    fireEvent.change(input, { target: { value: "spanish" } });

    const languagesState = getLanguagesState();

    expect(store.dispatch).toHaveBeenCalledWith(
      updateLanguage({
        id: expect.anything(),
        field: "language",
        value: "spanish",
      })
    );
    expect(languagesState[0].language).toBe("spanish");
  });

  it("should dispatch updateLanguage action when slider is changed", async () => {
    renderComponent();

    const slider = screen.getByLabelText("Small steps");

    fireEvent.change(slider, { target: { value: "1" } });

    const languagesState = getLanguagesState();

    expect(store.dispatch).toHaveBeenCalledWith(
      updateLanguage({ id: 0, field: "level", value: 1 })
    );
    expect(languagesState[0].level).toBe(1);
  });
});
