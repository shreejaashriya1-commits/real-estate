export const brandColors = {
  primary: "#818263",
  secondary: "#C2C395",
  blush: "#DDBAAE",
  peach: "#EFD7CF",
  oat: "#DCD4C1",
  cream: "#F6EAD4",
  background: "#FFFAF2",
} as const;

export const fonts = {
  heading: "Cormorant Garamond",
  sans: "Inter",
} as const;

export type BrandColor = keyof typeof brandColors;
