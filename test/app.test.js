const { test } = require('node:test');
const assert = require('node:assert');
const { createServer } = require('../src/app');

test('GET / retorna Hello World', async () => {
  const server = createServer().listen(0);
  const { port } = server.address();
  const res = await fetch(`http://localhost:${port}/`);
  assert.strictEqual(res.status, 200);
  assert.strictEqual(await res.text(), 'Hello World!');
  server.close();
});

test('GET /health retorna status ok', async () => {
  const server = createServer().listen(0);
  const { port } = server.address();
  const res = await fetch(`http://localhost:${port}/health`);
  assert.deepStrictEqual(await res.json(), { status: 'ok' });
  server.close();
});
