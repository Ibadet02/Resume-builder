import { configureStore } from "@reduxjs/toolkit";
import editReducer from "../../../../../../redux/resume/edit/editSlice";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { Provider } from "react-redux";
import Skills from "./Skills";
import { EditState } from "../../../../../../redux/resume/resumeTypes";

const mockSkills = ["React", "Redux"];

const createTestStore = () => {
  return configureStore({
    reducer: {
      edit: editReducer,
    },
    preloadedState: {
      edit: {
        activeResume: {
          resumeState: {
            skills: mockSkills,
          },
        },
        loading: false,
        error: null,
      } as EditState
    },
  });
};

describe("Skills", () => {
  let store: ReturnType<typeof createTestStore>;

  const getSkillsState = () => {
    return store.getState().edit.activeResume?.resumeState.skills || [];
  };

  beforeEach(() => {
    store = createTestStore();

    jest.spyOn(store, "dispatch");
  });

  const renderComponent = () => {
    render(
      <Provider store={store}>
        <Skills skills={getSkillsState()} />
      </Provider>
    );
  };

  it("should render with the correct skills data", () => {
    renderComponent();

    expect(screen.getByText("Skills")).toBeInTheDocument();
    mockSkills.forEach((skill) => {
      expect(screen.getByText(skill)).toBeInTheDocument();
    });
  });

  it("should dispatch addSkill action when add button is clicked", async () => {
    renderComponent();

    const addButton = screen.getByTestId("add-skill-button");
    const input = screen.getByPlaceholderText("Type a skill and press Enter");

    // fireEvent.change(input, { target: { value: "mySkill" } });

    fireEvent.change(input, { target: { value: "mySkill" } });

    expect(input).toHaveValue("mySkill");

    fireEvent.click(addButton);

    expect(input).toHaveValue("");
    expect(getSkillsState()[2]).toBe("mySkill");
    expect(getSkillsState().length).toBe(3);

    renderComponent();

    await waitFor(() => {
      expect(screen.getByText("mySkill")).toBeInTheDocument();
    });
  });

//   it("should dispatch removeSkill action when remove button is clicked", () => {
//     renderComponent();

//     console.log("before: ", getSkillsState());

//     const removeButton = screen.getAllByTestId("remove-skill-button")[0];

//     console.log("removeButton: ", removeButton);

//     fireEvent.click(removeButton);
//     fireEvent.click(removeButton);

//     console.log("after: ", getSkillsState());

//     expect(getSkillsState().length).toBe(1);
//   });
});
