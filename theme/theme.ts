// Color palette based on #291720
export const colorPalette = {
  base: '#291720', // deep plum
  lightTint: '#4B3342', // lighter tint
  darkShade: '#170C13', // darker shade
  complement: '#173029', // complementary greenish
  accent1: '#29172F', // analogous purple
  accent2: '#29172A', // analogous magenta
};

// Theme using the color palette
export const theme = {
  background: colorPalette.base,
  text: colorPalette.lightTint,
  accent: colorPalette.accent1,
  border: colorPalette.darkShade,
};