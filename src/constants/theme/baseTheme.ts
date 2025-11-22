const baseTheme = {
  fonts: {
    primary: "'Roboto', sans-serif",
  },
  fontSizes: {
    small: "0.8rem",
    medium: "1rem",
    large: "1.3rem",
  },
  spacing: {
    xs: "4px",
    sm: "8px",
    md: "16px",
    lg: "24px",
    xl: "32px",
  },
  breakpoints: {
    mobile: "480px",
    tablet: "768px",
    desktop: "1024px",
  },
  borderRadius: "4px",
  transition: {
    theme: ".3s",
  },
  commonColors: {
    white: "#fff",
    black: "#000",
  }
};

export type BaseTheme = typeof baseTheme;


export default baseTheme;