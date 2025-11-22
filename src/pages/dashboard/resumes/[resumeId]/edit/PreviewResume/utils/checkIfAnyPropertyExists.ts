function checkIfAnyPropertyExists(array: object[]) {
  return array.some((obj) =>
    Object.entries(obj).some(([key, value]) => key !== "id" && value)
  );
}
export default checkIfAnyPropertyExists;
