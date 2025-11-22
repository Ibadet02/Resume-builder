import generateLangLevelText from "./generateLangLevelText";

describe("generateLangLevelText", () => {
    it("should return an empty string if the level is 0", () => {
        const level = 0;

        expect(generateLangLevelText(level)).toBe("");
    });

    it("should return 'Beginner' if the level is 1", () => {
        const level = 1;

        expect(generateLangLevelText(level)).toBe("Beginner");
    });

    it("should return 'Intermediate' if the level is 2", () => {
        const level = 2;

        expect(generateLangLevelText(level)).toBe("Intermediate");
    });

    it("should return 'Fluent' if the level is 2", () => {
        const level = 3;

        expect(generateLangLevelText(level)).toBe("Fluent");
    });

    it("should return 'Native' if the level is more than 3", () => {
        const level = 4;

        expect(generateLangLevelText(level)).toBe("Native");
    });
})