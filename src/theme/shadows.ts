import { Platform, ViewStyle } from "react-native";

export const shadows: Record<"card" | "button", ViewStyle> = {
  card: Platform.select({
    ios: {
      shadowColor: "#1F242D",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.08,
      shadowRadius: 12,
    },
    android: {
      elevation: 3,
    },
    default: {
      shadowColor: "#1F242D",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.08,
      shadowRadius: 12,
    },
  }) as ViewStyle,
  button: Platform.select({
    ios: {
      shadowColor: "#1F242D",
      shadowOffset: { width: 0, height: 3 },
      shadowOpacity: 0.14,
      shadowRadius: 6,
    },
    android: {
      elevation: 4,
    },
    default: {
      shadowColor: "#1F242D",
      shadowOffset: { width: 0, height: 3 },
      shadowOpacity: 0.14,
      shadowRadius: 6,
    },
  }) as ViewStyle,
};
