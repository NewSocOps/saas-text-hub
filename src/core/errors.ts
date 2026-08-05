export type ErrorCode =
  | 'INVALID_INPUT'
  | 'UNSUPPORTED_MODE'
  | 'INVALID_BASE64'
  | 'EMPTY_INPUT'
  | 'INTERNAL_ERROR';

export class ConverterError extends Error {
  code: ErrorCode;

  constructor(code: ErrorCode, message: string) {
    super(message);
    this.code = code;
  }
}

export const errorResponse = (code: ErrorCode, message: string) => ({
  error: { code, message },
});
