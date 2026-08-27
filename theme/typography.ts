import type { TextStyle } from "react-native";

import { colors } from "./colors";

export const typography = {
  hero: {
    color: colors.ink,
    fontFamily: "System",
    fontSize: 44,
    fontWeight: "800",
    lineHeight: 52,
  },
  title: {
    color: colors.ink,
    fontFamily: "System",
    fontSize: 36,
    fontWeight: "800",
    lineHeight: 42,
  },
  brand: {
    color: colors.ink,
    fontFamily: "System",
    fontSize: 40,
    fontWeight: "800",
    lineHeight: 44,
  },
  body: {
    color: colors.body,
    fontFamily: "System",
    fontSize: 23,
    fontWeight: "400",
    lineHeight: 34,
  },
  button: {
    color: colors.canvas,
    fontFamily: "System",
    fontSize: 22,
    fontWeight: "800",
    lineHeight: 28,
  },
  bubble: {
    color: colors.hello,
    fontFamily: "System",
    fontSize: 27,
    fontWeight: "600",
    lineHeight: 34,
  },
} as const satisfies Record<string, TextStyle>;

export type TypographyVariant = keyof typeof typography;
