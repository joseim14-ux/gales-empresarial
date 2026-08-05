// Tipografía: Manrope para títulos/display, Inter para texto de cuerpo.
// Se cargan como fuentes custom vía @expo-google-fonts en App.js

export const fonts = {
  displayBold: "Manrope_800ExtraBold",
  displaySemibold: "Manrope_700Bold",
  displayMedium: "Manrope_600SemiBold",
  bodyRegular: "Inter_400Regular",
  bodyMedium: "Inter_500Medium",
  bodySemibold: "Inter_600SemiBold",
  bodyBold: "Inter_700Bold",
};

export const typography = {
  h1: { fontFamily: fonts.displayBold, fontSize: 26 },
  h2: { fontFamily: fonts.displayBold, fontSize: 22 },
  h3: { fontFamily: fonts.displaySemibold, fontSize: 19 },
  title: { fontFamily: fonts.displaySemibold, fontSize: 16 },
  body: { fontFamily: fonts.bodyRegular, fontSize: 15 },
  bodyMedium: { fontFamily: fonts.bodyMedium, fontSize: 14 },
  label: { fontFamily: fonts.bodyMedium, fontSize: 13 },
  caption: { fontFamily: fonts.bodyRegular, fontSize: 12 },
  tiny: { fontFamily: fonts.bodyRegular, fontSize: 11 },
};

export default typography;
