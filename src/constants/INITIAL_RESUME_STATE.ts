export const INITIAL_RESUME_STATE = {
  jobPosition: "",
  firstName: "",
  lastName: "",
  headline: "",
  email: "",
  phone: "",
  address: "",
  postCode: "",
  city: "",
  skills: [] as string[],
  languages: [
    {
      id: 1,
      language: "",
      level: 0,
    },
  ],
  education: [
    {
      id: 1,
      school: "",
      degree: "",
      fieldOfStudy: "",
      startDate: null as unknown as string,
      endDate: null as unknown as string,
      description: "",
    },
  ],
  employment: [
    {
      id: 1,
      company: "",
      position: "",
      city: "",
      startDate: null as unknown as string,
      endDate: null as unknown as string,
      description: "",
    },
  ],
  styles: {
    template: "American",
    fontFamily: "Arial",
    fontSize: "12",
    lineHeight: "1.5",
    color: "#009949",
  },
};
