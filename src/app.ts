import express from 'express';
import bodyParser from 'body-parser';
import { slugify } from './converters/slugify';
import { base64Encode, base64Decode } from './converters/base64';
import { generateUuidV4 } from './converters/uuid';
import { convertCase } from './converters/case';
import { ConverterError, errorResponse } from './core/errors';

const app = express();
app.use(bodyParser.json());

const wrap = (fn: (req: express.Request, res: express.Response) => void | Promise<void>) =>
  async (req: express.Request, res: express.Response) => {
    try {
      await fn(req, res);
    } catch (err) {
      if (err instanceof ConverterError) {
        const status =
          err.code === 'EMPTY_INPUT' ||
          err.code === 'INVALID_INPUT' ||
          err.code === 'UNSUPPORTED_MODE' ||
          err.code === 'INVALID_BASE64'
            ? 400
            : 500;
        return res.status(status).json(errorResponse(err.code, err.message));
      }
      return res.status(500).json(errorResponse('INTERNAL_ERROR', 'Internal server error.'));
    }
  };

app.post('/api/v1/slugify', wrap((req, res) => {
  const { input } = req.body || {};
  if (typeof input !== 'string') {
    throw new ConverterError('INVALID_INPUT', 'Input must be a non-empty string.');
  }
  const result = slugify(input);
  res.status(200).json({ result });
}));

app.post('/api/v1/base64/encode', wrap((req, res) => {
  const { input } = req.body || {};
  if (typeof input !== 'string') {
    throw new ConverterError('INVALID_INPUT', 'Input must be a non-empty string.');
  }
  const result = base64Encode(input);
  res.status(200).json({ result });
}));

app.post('/api/v1/base64/decode', wrap((req, res) => {
  const { input } = req.body || {};
  if (typeof input !== 'string') {
    throw new ConverterError('INVALID_INPUT', 'Input must be a non-empty string.');
  }
  const result = base64Decode(input);
  res.status(200).json({ result });
}));

app.post('/api/v1/uuid', wrap((_req, res) => {
  const result = generateUuidV4();
  res.status(200).json({ result });
}));

app.post('/api/v1/case', wrap((req, res) => {
  const { input, mode } = req.body || {};
  if (typeof input !== 'string') {
    throw new ConverterError('INVALID_INPUT', 'Input must be a non-empty string.');
  }
  if (typeof mode !== 'string') {
    throw new ConverterError('UNSUPPORTED_MODE', 'Unsupported case mode.');
  }
  const result = convertCase(input, mode as any);
  res.status(200).json({ result });
}));

export default app;
