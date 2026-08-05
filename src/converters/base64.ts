import { ConverterError } from '../core/errors';

export const base64Encode = (input: string): string => {
  if (input.length === 0) {
    throw new ConverterError('EMPTY_INPUT', 'Input must be a non-empty string.');
  }
  return Buffer.from(input, 'utf8').toString('base64');
};

export const base64Decode = (input: string): string => {
  if (input.length === 0) {
    throw new ConverterError('EMPTY_INPUT', 'Input must be a non-empty string.');
  }
  try {
    const buf = Buffer.from(input, 'base64');
    const decoded = buf.toString('utf8');
    if (Buffer.from(decoded, 'utf8').toString('base64') !== input) {
      throw new Error('mismatch');
    }
    return decoded;
  } catch {
    throw new ConverterError('INVALID_BASE64', 'Input must be a valid Base64 string.');
  }
};
