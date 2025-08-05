export const isValidURL = (url) => {
  try {
    new URL(url);
    return true;
  } catch (_) {
    return false;
  }
};

export const isValidShortcode = (code) => /^[a-zA-Z0-9]{4,10}$/.test(code);
export const isPositiveInteger = (val) => Number.isInteger(Number(val)) && Number(val) > 0;

