import { ConverterError } from '../core/errors';

const normalizeInput = (input: string): string => input.trim();

export const slugify = (input: string): string => {
  const trimmed = normalizeInput(input);
  if (!trimmed) {
    throw new ConverterError('EMPTY_INPUT', 'Input must be a non-empty string.');
  }

  let s = trimmed.toLowerCase();
  s = s.replace(/[^a-z0-9]+/g, '-');
  s = s.replace(/-+/g, '-');
  s = s.replace(/^-+/, '').replace(/-+$/, '');

  if (!s) {
    throw new ConverterError('EMPTY_INPUT', 'Input must contain at least one alphanumeric character.');
  }

  return s;
};
