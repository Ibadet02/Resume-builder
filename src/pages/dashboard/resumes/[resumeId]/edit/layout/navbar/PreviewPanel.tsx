import { useDispatch } from "react-redux";
import React, { useState } from "react";
import { Styles } from "../../../../../../../redux/resume/resumeTypes";
import { AppDispatch } from "../../../../../../../redux/store";
import {
  FONT_FAMILIES,
  FONT_SIZES,
  LINE_HEIGHTS,
  TEMPLATES,
} from "../../../../../../../constants/RESUME_STYLES";
import StyledPreviewPanel from "./PreviewPanel.styled";
import { updateStyles } from "../../../../../../../redux/resume/edit/editSlice";

interface PreviewPanelProps {
  styles: Styles;
}

const PreviewPanel: React.FC<PreviewPanelProps> = ({ styles }) => {
  const dispatch = useDispatch<AppDispatch>();

  const [tempColor, setTempColor] = useState(styles.color);

  const handleUpdateStyles = (
    e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>
  ) => {
    const { name, value } = e.target;
    if (name === "color") {
      setTempColor(value);
    } else {
      dispatch(updateStyles({ field: name as keyof typeof styles, value }));
    }
  };

  const handleColorMouseUp = (e: React.MouseEvent) => {
    const { name } = e.target as HTMLInputElement;
    dispatch(
      updateStyles({ field: name as keyof typeof styles, value: tempColor })
    );
  };

  return (
    <StyledPreviewPanel>
      <select
        name="template"
        data-testid="template-select"
        id="template"
        value={styles.template}
        onChange={handleUpdateStyles}
      >
        {TEMPLATES.map((template) => (
          <option key={template} value={template}>
            {template}
          </option>
        ))}
      </select>
      <select
        name="fontFamily"
        id="fontFamily"
        value={styles.fontFamily}
        onChange={handleUpdateStyles}
      >
        {FONT_FAMILIES.map((fontFamily) => (
          <option key={fontFamily} value={fontFamily}>
            {fontFamily}
          </option>
        ))}
      </select>
      <select
        name="fontSize"
        id="fontSize"
        value={styles.fontSize}
        onChange={handleUpdateStyles}
      >
        {FONT_SIZES.map((fontSize) => (
          <option key={fontSize} value={fontSize}>
            {fontSize}
          </option>
        ))}
      </select>
      <select
        name="lineHeight"
        id="lineHeight"
        value={styles.lineHeight}
        onChange={handleUpdateStyles}
      >
        {LINE_HEIGHTS.map((lineHeight) => (
          <option key={lineHeight} value={lineHeight}>
            {lineHeight}
          </option>
        ))}
      </select>
      <input
        type="color"
        name="color"
        id="color"
        value={tempColor}
        onChange={handleUpdateStyles}
        onMouseLeave={handleColorMouseUp}
      />
    </StyledPreviewPanel>
  );
};

export default React.memo(PreviewPanel);
