export const fontFamilies = {
  regular: "Poppins-Regular",
  medium: "Poppins-Medium",
  semiBold: "Poppins-SemiBold",
  bold: "Poppins-Bold",
} as const;

export const typography = {
  display: {
    fontFamily: fontFamilies.bold,
    fontSize: 30,
    lineHeight: 38,
  },
  h1: {
    fontFamily: fontFamilies.bold,
    fontSize: 24,
    lineHeight: 32,
  },
  h2: {
    fontFamily: fontFamilies.semiBold,
    fontSize: 20,
    lineHeight: 28,
  },
  h3: {
    fontFamily: fontFamilies.semiBold,
    fontSize: 17,
    lineHeight: 24,
  },
  body: {
    fontFamily: fontFamilies.regular,
    fontSize: 15,
    lineHeight: 22,
  },
  bodyMedium: {
    fontFamily: fontFamilies.medium,
    fontSize: 15,
    lineHeight: 22,
  },
  caption: {
    fontFamily: fontFamilies.medium,
    fontSize: 12,
    lineHeight: 16,
  },
  button: {
    fontFamily: fontFamilies.bold,
    fontSize: 16,
    lineHeight: 22,
  },
} as const;
