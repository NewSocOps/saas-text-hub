import app from './app';

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Text Converter Hub v0.1 listening on port ${port}`);
});
