const generateLangLevelText = (level: number) => {
  if (level === 0) {
    return "";
  }
  if (level === 1) {
    return "Beginner";
  }
  if (level === 2) {
    return "Intermediate";
  }
  if (level === 3) {
    return "Fluent";
  }
  return "Native";
};

export default generateLangLevelText;
