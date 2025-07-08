import { fromByteArray } from 'base64-js';

export const encodeBase64Safe = (str: string): string => {
  const encoder = new TextEncoder();
  try {
    const utf8Bytes = encoder.encode(str);
    const encoded = fromByteArray(utf8Bytes);
    return encoded;
  } catch {
    return str;
  }
};
