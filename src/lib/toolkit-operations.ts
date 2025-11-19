export const toBase64 = (input: string): string => {
  try {
    return btoa(input);
  } catch (e) {
    return 'Invalid input for Base64 encoding.';
  }
};
export const fromBase64 = (input: string): string => {
  try {
    return atob(input);
  } catch (e) {
    return 'Invalid Base64 string.';
  }
};
export const rot13 = (input: string): string => {
  return input.replace(/[a-zA-Z]/g, (c) => {
    const charCode = c.charCodeAt(0);
    // Uppercase letters
    if (charCode >= 65 && charCode <= 90) {
      return String.fromCharCode(((charCode - 65 + 13) % 26) + 65);
    }
    // Lowercase letters
    if (charCode >= 97 && charCode <= 122) {
      return String.fromCharCode(((charCode - 97 + 13) % 26) + 97);
    }
    return c;
  });
};
export const toHex = (input: string): string => {
  let hex = '';
  for (let i = 0; i < input.length; i++) {
    hex += input.charCodeAt(i).toString(16).padStart(2, '0');
  }
  return hex;
};
export const fromHex = (input: string): string => {
  let str = '';
  // Ensure hex string has an even length
  const hex = input.length % 2 !== 0 ? '0' + input : input;
  for (let i = 0; i < hex.length; i += 2) {
    const hexByte = hex.substr(i, 2);
    const charCode = parseInt(hexByte, 16);
    if (isNaN(charCode)) {
      return 'Invalid Hex string.';
    }
    str += String.fromCharCode(charCode);
  }
  return str;
};
export const operations = {
  'to-base64': { name: 'To Base64', function: toBase64 },
  'from-base64': { name: 'From Base64', function: fromBase64 },
  'rot13': { name: 'ROT13', function: rot13 },
  'to-hex': { name: 'To Hex', function: toHex },
  'from-hex': { name: 'From Hex', function: fromHex },
};
export type OperationKey = keyof typeof operations;