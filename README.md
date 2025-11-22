# Resume Builder

The Resume Builder App is a user-friendly web application that helps users create professional resumes quickly and easily. The app allows users to input their personal information, customize the layout, style, and color scheme of their resumes, and preview the final result in real-time. Once satisfied with their resume, users can save their information, store it securely, and access it later, ensuring they always have an up-to-date CV.

Features Implemented:
- User Input Form: The app provides an interactive form where users can input details like personal information, work experience, skills, education, and more. The form captures all necessary resume sections and dynamically displays them as users fill them out.
- Real-time CV Preview: As users enter their details into the form, they can see an instant preview of their resume on the same page. This helps users visualize their resume's layout.
- Customizable Styling: The app offers pre-built styles and themes for the resume, allowing users to choose from a selection of layouts, fonts, and color schemes
- Firebase Data Management: The app uses Firebase for data management, enabling users to save their resume information securely in the cloud.
- User Authentication: To ensure the security and privacy of users' resumes, the app integrates Firebase Authentication. Users can sign up, log in, and manage their resumes under a secure, authenticated session, protecting their data and allowing them to retrieve their resumes when needed.

You may probably see more features because
***the Work is ongoing***


### Technologies Used:

- **Frontend**: React, Redux, TypeScript
- **API**: Firebase
- **Styling**: CSS in JS (Styled components), MUI
- **State Management**: Redux
- **Development server**: npm
- **Unit testing**: Jest, React testing library


## Getting started

1) download the code and install dependencies: First, install the copy to your local machine and run:
  `npm install`
on the terminal. (this will install all the packages you need to run the app).

2) To run the project, run:
  `npm run dev`
on the terminal

3) Done. You will find yourself in the sign-in page. You can click on the "Sign Up" link, sign up for the application, and explore the app :)



## Integrate with your tools

- [ ] [Set up project integrations](https://gitlab.nixdev.co/ismayilov.i/resume-builder/-/settings/integrations)

## Collaborate with your team

- [ ] [Invite team members and collaborators](https://docs.gitlab.com/ee/user/project/members/)
- [ ] [Create a new merge request](https://docs.gitlab.com/ee/user/project/merge_requests/creating_merge_requests.html)
- [ ] [Automatically close issues from merge requests](https://docs.gitlab.com/ee/user/project/issues/managing_issues.html#closing-issues-automatically)
- [ ] [Enable merge request approvals](https://docs.gitlab.com/ee/user/project/merge_requests/approvals/)
- [ ] [Set auto-merge](https://docs.gitlab.com/ee/user/project/merge_requests/merge_when_pipeline_succeeds.html)

## Test and Deploy

Use the built-in continuous integration in GitLab.

- [ ] [Get started with GitLab CI/CD](https://docs.gitlab.com/ee/ci/quick_start/index.html)
- [ ] [Analyze your code for known vulnerabilities with Static Application Security Testing (SAST)](https://docs.gitlab.com/ee/user/application_security/sast/)
- [ ] [Deploy to Kubernetes, Amazon EC2, or Amazon ECS using Auto Deploy](https://docs.gitlab.com/ee/topics/autodevops/requirements.html)
- [ ] [Use pull-based deployments for improved Kubernetes management](https://docs.gitlab.com/ee/user/clusters/agent/)
- [ ] [Set up protected environments](https://docs.gitlab.com/ee/ci/environments/protected_environments.html)

***

- Replace `tseslint.configs.recommended` to `tseslint.configs.recommendedTypeChecked` or `tseslint.configs.strictTypeChecked`
- Optionally add `...tseslint.configs.stylisticTypeChecked`
- Install [eslint-plugin-react](https://github.com/jsx-eslint/eslint-plugin-react) and update the config:

```js
// eslint.config.js
import react from 'eslint-plugin-react'

export default tseslint.config({
  // Set the react version
  settings: { react: { version: '18.3' } },
  plugins: {
    // Add the react plugin
    react,
  },
  rules: {
    // other rules...
    // Enable its recommended rules
    ...react.configs.recommended.rules,
    ...react.configs['jsx-runtime'].rules,
  },
})