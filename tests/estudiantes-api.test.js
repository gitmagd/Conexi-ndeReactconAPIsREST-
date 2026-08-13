import test from 'node:test';
import assert from 'node:assert/strict';

import { app } from '../server.js';

test('GET /api/estudiantes responde con un array', async () => {
  const server = app.listen(0);

  await new Promise((resolve) => server.once('listening', resolve));

  const { port } = server.address();
  const response = await fetch(`http://localhost:${port}/api/estudiantes`);
  const body = await response.json();

  assert.equal(response.status, 200);
  assert.ok(Array.isArray(body));

  await new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });
});
