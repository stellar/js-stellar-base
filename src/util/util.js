export const trimEnd = (input, char) => {
  const isNumber = typeof input === 'number';
  let str = String(input);

  if (char) {
    while (str.endsWith(char)) {
      str = str.slice(0, -char.length);
    }
  }

  return isNumber ? Number(str) : str;
};
