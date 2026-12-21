export const colors = {
  primary: "#FF7A00",
  primaryDark: "#D96000",
  primaryLight: "#FFF1E0",

  secondary: "#6C4CE0",
  secondaryDark: "#5135B8",
  secondaryLight: "#EFEAFE",

  success: "#58CC02",
  successDark: "#46A302",
  successLight: "#E9F9DB",

  warning: "#FFC800",
  warningDark: "#E0A800",
  warningLight: "#FFF8D6",

  danger: "#FF4B4B",
  dangerDark: "#D92D2D",
  dangerLight: "#FFE5E5",

  background: "#F8F6F2",
  surface: "#FFFFFF",
  surfaceMuted: "#F1EEE9",

  ink: "#1F242D",
  inkSecondary: "#4B5563",
  inkMuted: "#6B7280",

  border: "#E5E0D8",
  borderStrong: "#D1C9BE",
} as const;

export type ColorToken = keyof typeof colors;
