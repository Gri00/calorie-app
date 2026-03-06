import { Platform } from "react-native";

const purple = "#7B2FF7";
const yellow = "#FFD60A";

export const Colors = {
  light: {
    background: "#F5F2FF",
    surface: "rgba(255,255,255,0.7)",
    text: "#1A1A1A",
    tint: purple,
    accent: yellow,
    icon: "#6B6B6B",
    tabIconDefault: "#9CA3AF",
    tabIconSelected: purple,
    glass: "rgba(255,255,255,0.6)",
  },

  dark: {
    background: "#0F0A1F",
    surface: "rgba(123,47,247,0.15)",
    text: "#FFFFFF",
    tint: purple,
    accent: yellow,
    icon: "#A1A1AA",
    tabIconDefault: "#6B7280",
    tabIconSelected: yellow,
    glass: "rgba(255,255,255,0.08)",
  },
};

export const Fonts = Platform.select({
  ios: {
    sans: "system-ui",
    serif: "ui-serif",
    rounded: "ui-rounded",
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', sans-serif",
    mono: "SFMono-Regular, Menlo, monospace",
  },
});
