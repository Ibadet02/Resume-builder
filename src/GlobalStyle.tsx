import { createGlobalStyle } from "styled-components";

const GlobalStyle = createGlobalStyle`
    * {
        padding: 0;
        margin: 0;
        box-sizing: border-box;
    }

    body {
        height: 100vh;
        width: 100%;
        overflow: hidden;
        background-color: ${(props) => props.theme.colors.body};
        transition: background-color ${(props) => props.theme.transition.theme};
    }
`;

export default GlobalStyle;
