module.exports = {
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "deep-navy": "#171B45",
        "warm-ivory": "#F5F1E8",
        "forest-green": "#344C3A",
        "on-forest-green": "#FFFFFF",
        "sage-green": "#9BAA91",
        "natural-beige": "#D8C5A5",
        "soft-olive": "#A5A078",
        "muted-terracotta": "#B97863",
        primary: "#171B45",
        "on-primary": "#F5F1E8",
        "primary-deep": "#171B45",
        "on-primary-deep": "#FFFFFF",
        secondary: "#9BAA91",
        "on-secondary": "#171B45",
        surface: "#F5F1E8",
        "on-surface": "#171B45",
        "surface-container-low": "#EFE9DC",
        "surface-container": "#E6DEC9",
        "surface-container-high": "#D8C5A5",
        "on-surface-variant": "#3D4258",
        outline: "#7A7064",
        "outline-variant": "#D1C5B6",
        success: "#344C3A",
        "on-success": "#FFFFFF",
        warning: "#8A5A00",
        "on-warning": "#FFFFFF",
        error: "#BA1A1A",
        "on-error": "#FFFFFF",
      },
      borderRadius: {
        sm: "4px",
        DEFAULT: "8px",
        md: "12px",
        lg: "16px",
        xl: "24px",
        full: "9999px",
      },
      spacing: {
        "gutter-xs": "4px",
        "gutter-sm": "8px",
        "gutter-md": "16px",
        "gutter-lg": "24px",
        "gutter-xl": "32px",
        section: "64px",
        "page-margin": "32px",
      },
      fontFamily: {
        display: ['"Playfair Display Variable"', "sans-serif"],
        headline: ['"Playfair Display Variable"', "sans-serif"],
        title: ['"Karla Variable"', "sans-serif"],
        body: ['"Karla Variable"', "sans-serif"],
        label: ['"Karla Variable"', "sans-serif"],
        mono: ['"Spline Sans Mono"', "monospace"],
      },
      fontSize: {
        "display-lg": [
          "48px",
          { lineHeight: "54px", letterSpacing: "-0.5px", fontWeight: "600" },
        ],
        "display-lg-mobile": [
          "32px",
          { lineHeight: "38px", letterSpacing: "-0.25px", fontWeight: "600" },
        ],
        "headline-lg": [
          "36px",
          { lineHeight: "42px", letterSpacing: "-0.25px", fontWeight: "600" },
        ],
        "headline-lg-mobile": [
          "28px",
          { lineHeight: "34px", letterSpacing: "-0.2px", fontWeight: "600" },
        ],
        "headline-md": [
          "28px",
          { lineHeight: "34px", letterSpacing: "-0.15px", fontWeight: "600" },
        ],
        "headline-sm": [
          "22px",
          { lineHeight: "28px", letterSpacing: "0px", fontWeight: "600" },
        ],
        "title-lg": [
          "20px",
          { lineHeight: "26px", letterSpacing: "0px", fontWeight: "600" },
        ],
        "title-md": [
          "16px",
          { lineHeight: "22px", letterSpacing: "0px", fontWeight: "600" },
        ],
        "title-sm": [
          "14px",
          { lineHeight: "20px", letterSpacing: "0.1px", fontWeight: "600" },
        ],
        "body-lg": [
          "16px",
          { lineHeight: "24px", letterSpacing: "0px", fontWeight: "400" },
        ],
        "body-md": [
          "14px",
          { lineHeight: "21px", letterSpacing: "0px", fontWeight: "400" },
        ],
        "body-sm": [
          "12px",
          { lineHeight: "18px", letterSpacing: "0.1px", fontWeight: "400" },
        ],
        "label-lg": [
          "14px",
          { lineHeight: "20px", letterSpacing: "0.1px", fontWeight: "600" },
        ],
        "label-md": [
          "12px",
          { lineHeight: "16px", letterSpacing: "0.2px", fontWeight: "600" },
        ],
        "label-sm": [
          "12px",
          { lineHeight: "16px", letterSpacing: "0.2px", fontWeight: "600" },
        ],
        "mono-md": [
          "14px",
          { lineHeight: "20px", letterSpacing: "0px", fontWeight: "500" },
        ],
        "mono-sm": [
          "12px",
          { lineHeight: "16px", letterSpacing: "0px", fontWeight: "500" },
        ],
      },
      transitionDuration: {
        "state-change": "150ms",
        "surface-enter": "240ms",
        "surface-exit": "160ms",
      },
      transitionDelay: {
        "state-change": "0ms",
        "surface-enter": "0ms",
        "surface-exit": "0ms",
      },
      transitionTimingFunction: {
        "state-change": "ease-out",
        "surface-enter": "cubic-bezier(0.2, 0, 0, 1)",
        "surface-exit": "cubic-bezier(0.3, 0, 1, 1)",
      },
    },
  },
};

module.exports.content = [
  "./{pages,layouts,components,screens,hooks,utils,constants}/**/*.{ts,tsx}",
];
module.exports.plugins = [require("@tailwindcss/forms")];
