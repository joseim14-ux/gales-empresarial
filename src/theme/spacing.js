// Escala única de espaciado, radios y alturas para que TODAS las pantallas
// se vean consistentes (mismo radio de tarjetas, misma altura de botones, etc.)

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

export const radius = {
  card: 16, // radio de borde único para TODAS las tarjetas
  button: 16, // radio de borde único para TODOS los botones principales
  pill: 999,
  input: 12,
};

export const layout = {
  screenPaddingH: 20, // margen horizontal único en todas las pantallas
  buttonHeight: 52, // altura única de botones principales
};

export default { spacing, radius, layout };
