import React, { useRef } from "react";
import {
  BtnBold,
  BtnBulletList,
  BtnClearFormatting,
  BtnItalic,
  BtnLink,
  BtnNumberedList,
  BtnRedo,
  BtnStrikeThrough,
  BtnStyles,
  BtnUnderline,
  BtnUndo,
  Separator,
  Toolbar,
  Editor,
  EditorProvider,
  ContentEditableEvent,
} from "react-simple-wysiwyg";
import { useDispatch } from "react-redux";
import { AppDispatch } from "../../../../../../redux/store";
import {
  Education,
  Employment,
} from "../../../../../../redux/resume/resumeTypes";
import StyledRichRextEditor from "./RichTextEditor.styled";
import { updateEducationField, updateEmploymentField } from "../../../../../../redux/resume/edit/editSlice";

interface RichRextEditorProps {
  value: string;
  id: number;
  instutionType: "education" | "employment";
}

const RichRextEditor: React.FC<RichRextEditorProps> = ({
  value,
  id,
  instutionType,
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const editorRef = useRef<HTMLDivElement>(null);

  const handleTextChange = (e: ContentEditableEvent) => {
    const { value, name } = e.target;

    if (instutionType === "education") {
      dispatch(
        updateEducationField({
          id,
          field: name as keyof Education,
          value,
        })
      );
    } else {
      dispatch(
        updateEmploymentField({ id, field: name as keyof Employment, value })
      );
    }
  };

  const handleFocus = () => {
    editorRef.current?.focus();
  };

  return (
    <StyledRichRextEditor id={`description-${id}`}>
      <label onClick={handleFocus}>Description</label>
      <EditorProvider>
        <Editor
          role="textbox"
          value={value}
          ref={editorRef}
          onChange={(event: ContentEditableEvent) => handleTextChange(event)}
          name="description"
        >
          <Toolbar>
            <BtnBold />
            <BtnItalic />
            <BtnBulletList />
            <BtnClearFormatting />
            <Separator />
            <BtnLink />
            <BtnNumberedList />
            <BtnRedo />
            <BtnStrikeThrough />
            <BtnStyles />
            <BtnUnderline />
            <BtnUndo />
          </Toolbar>
        </Editor>
      </EditorProvider>
    </StyledRichRextEditor>
  );
};

export default RichRextEditor;
