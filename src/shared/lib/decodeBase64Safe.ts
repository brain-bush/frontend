import { toByteArray } from 'base64-js';

export const decodeBase64Safe = (str: string): string => {
  const decoder = new TextDecoder();
  try {
    const utf8Bytes = toByteArray(str);
    const decoded = decoder.decode(utf8Bytes);
    return decoded;
  } catch {
    return str;
  }
};
