export const getIdioma = () => {
  const idioma = navigator.language.toLowerCase();
  if (idioma.startsWith('es')) {
    return 'es';
  }
  if (idioma.startsWith('ca')) {
    return 'ca';
  }
  return 'en';
};
