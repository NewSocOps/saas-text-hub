import { ConverterError } from '../core/errors';

type Mode = 'lower' | 'upper' | 'title' | 'snake' | 'kebab';

const toWords = (input: string): string[] =>
  input
    .trim()
    .replace(/[_\-]+/g, ' ')
    .split(/\s+/)
    .filter(Boolean);

const toTitle = (input: string): string =>
  toWords(input)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(' ');

const toSnake = (input: string): string =>
  toWords(input)
    .map((w) => w.toLowerCase())
    .join('_');

const toKebab = (input: string): string =>
  toWords(input)
    .map((w) => w.toLowerCase())
    .join('-');

export const convertCase = (input: string, mode: Mode): string => {
  if (input.length === 0) {
    throw new ConverterError('EMPTY_INPUT', 'Input must be a non-empty string.');
  }

  switch (mode) {
    case 'lower':
      return input.toLowerCase();
    case 'upper':
      return input.toUpperCase();
    case 'title':
      return toTitle(input);
    case 'snake':
      return toSnake(input);
    case 'kebab':
      return toKebab(input);
    default:
      throw new ConverterError('UNSUPPORTED_MODE', 'Unsupported case mode.');
  }
};
