/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./constants/**/*.{js,jsx,ts,tsx}",
    "./theme/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        lingua: {
          canvas: "#FFFFFF",
          ink: "#050A30",
          body: "#626B86",
          muted: "#E8EAF2",
          mutedDark: "#C8CDDA",
          accent: "#5B3BFF",
          accentDark: "#4B2EF4",
          accentSoft: "#EEEAFE",
          bubbleBlue: "#EFF8FF",
          bubbleViolet: "#F5F2FF",
          bubblePeach: "#FFF2EB",
          hello: "#071026",
          hola: "#4A2DFF",
          nihao: "#FF4A32",
          fox: "#FF8A00",
        },
      },
      fontFamily: {
        sans: ["System"],
        rounded: ["Arial Rounded MT Bold", "System"],
      },
      fontSize: {
        "lingua-hero": ["44px", { lineHeight: "52px", fontWeight: "800" }],
        "lingua-title": ["36px", { lineHeight: "42px", fontWeight: "800" }],
        "lingua-brand": ["40px", { lineHeight: "44px", fontWeight: "800" }],
        "lingua-copy": ["23px", { lineHeight: "34px", fontWeight: "400" }],
        "lingua-button": ["22px", { lineHeight: "28px", fontWeight: "800" }],
        "lingua-bubble": ["27px", { lineHeight: "34px", fontWeight: "600" }],
      },
      borderRadius: {
        "lingua-sm": "16px",
        "lingua-md": "22px",
        "lingua-lg": "28px",
        "lingua-xl": "34px",
      },
      spacing: {
        "lingua-screen": "40px",
        "lingua-section": "58px",
        "lingua-button": "74px",
      },
      boxShadow: {
        "lingua-card": "0 12px 28px rgba(5, 10, 48, 0.08)",
        "lingua-button": "0 8px 0 #4B2EF4",
        "lingua-soft": "0 16px 32px rgba(5, 10, 48, 0.06)",
      },
    },
  },
  plugins: [],
};
