import checkIfAnyPropertyExists from "./checkIfAnyPropertyExists";

describe("checkIfAnyPropertyExists", () => {
  it("should return true if any non-id property exists", () => {
    const data = [{ id: 1, name: "John" }];

    expect(checkIfAnyPropertyExists(data)).toBe(true);
  });

  it("should return false if no non-id property exists", () => {
    const data = [{ id: 1 }];

    expect(checkIfAnyPropertyExists(data)).toBe(false);
  });

  it("should return false if all properties (except id) are falsy", () => {
    const data = [{ id: 1, name: "", age: 0, startDate: null }];

    expect(checkIfAnyPropertyExists(data)).toBe(false);
  });

  it("should return true if at least one object has a non-id property that is truthy", () => {
    const data = [
      { id: 1, name: "John" },
      { id: 2, name: "" },
      { id: 3, name: "", age: 0, startDate: null },
      { id: 4, name: "", age: 0, startDate: null, email: "" },
    ];

    expect(checkIfAnyPropertyExists(data)).toBe(true);
  });

  it("should return false for an empty array", () => {
    const data = [] as object[];

    expect(checkIfAnyPropertyExists(data)).toBe(false);
  });
});
