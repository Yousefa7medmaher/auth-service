import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import jwt from 'jsonwebtoken';

process.env.JWT_SECRET = 'test-secret';
const { default: app } = await import('../src/app.js');

let server, url;
before(() => new Promise((ok) => {
  server = app.listen(0, () => { url = `http://127.0.0.1:${server.address().port}`; ok(); });
}));
after(() => server.close());

const post = (path, body) => fetch(url + path, {
  method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body),
});

test('health is up without a database, ready is not', async () => {
  assert.equal((await fetch(`${url}/health`)).status, 200);
  assert.equal((await fetch(`${url}/ready`)).status, 503);
});

test('metrics are exposed for Prometheus', async () => {
  await fetch(`${url}/`);
  const body = await (await fetch(`${url}/metrics`)).text();
  assert.match(body, /http_request_duration_seconds_count\{.*service="auth-service"/);
});

test('verify-token accepts a good token and refuses a bad one', async () => {
  const token = jwt.sign({ id: '1', role: 'student' }, 'test-secret');
  const good = await fetch(`${url}/verify-token`, { headers: { authorization: `Bearer ${token}` } });
  assert.equal(good.status, 200);
  assert.equal((await good.json()).user.id, '1');
  const bad = await fetch(`${url}/verify-token`, { headers: { authorization: 'Bearer nope' } });
  assert.equal(bad.status, 401);
});

test('login refuses a query object instead of a string', async () => {
  assert.equal((await post('/api/login', { email: { $gt: '' }, password: 'x' })).status, 400);
});

test('register validates its input', async () => {
  assert.equal((await post('/api/register', { name: 'A', email: 'a@b.co', password: '123456' })).status, 400);
});
