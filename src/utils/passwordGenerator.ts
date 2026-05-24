export const generatePassword = (
  length: number,
  options: {
    upper: boolean;
    lower: boolean;
    numbers: boolean;
    symbols: boolean;
  }
) => {
  const charSets = {
    upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    lower: 'abcdefghijklmnopqrstuvwxyz',
    numbers: '0123456789',
    symbols: '!@#$%^&*()_+~|{}[]:;?><,./-=',
  };

  let allowedChars = '';
  if (options.upper) allowedChars += charSets.upper;
  if (options.lower) allowedChars += charSets.lower;
  if (options.numbers) allowedChars += charSets.numbers;
  if (options.symbols) allowedChars += charSets.symbols;

  if (allowedChars === '') return '';

  let password = '';
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * allowedChars.length);
    password += allowedChars[randomIndex];
  }
  return password;
};
