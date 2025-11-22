import getContrastColor from "./getContrastColor";

describe("getContrastColor", () => {
  it("should return #000000 if the color is empty", () => {
    const color = "";

    expect(getContrastColor(color)).toBe("#000000");
  });

  it("should return #000000 if the color is white", () => {
    const color = "#FFFFFF";

    expect(getContrastColor(color)).toBe("#000000");
  });

  it("should return #FFFFFF if the color is black", () => {
    const color = "#000000";

    expect(getContrastColor(color)).toBe("#FFFFFF");
  });
});
