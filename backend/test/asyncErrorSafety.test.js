const test = require('node:test');
const assert = require('node:assert/strict');
const express = require('express');
const { asyncRouter } = require('../src/middleware/asyncHandler');
const { errorHandler, classify } = require('../src/middleware/errorHandler');

process.env.JWT_SECRET = process.env.JWT_SECRET || 'test-secret-for-async-error-safety-000000';

async function withServer(app, fn) {
  const server = app.listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  try {
    return await fn(`http://127.0.0.1:${server.address().port}`);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
}

test('a rejected async handler becomes a JSON error instead of crashing the process', async () => {
  const unhandled = [];
  const onUnhandled = (reason) => unhandled.push(reason);
  process.on('unhandledRejection', onUnhandled);
  try {
    const router = asyncRouter();
    router.get('/boom', async () => { throw new Error('connect ECONNREFUSED 10.0.0.5:27017 secret-cluster'); });
    router.get('/cast', async () => { const err = new Error('Cast to ObjectId failed'); err.name = 'CastError'; throw err; });
    router.get('/ok', (req, res) => res.json({ ok: true }));
    const app = express();
    app.use(express.json());
    app.use('/api', router);
    app.use(errorHandler);

    await withServer(app, async (base) => {
      const boom = await fetch(`${base}/api/boom`);
      assert.equal(boom.status, 503);
      const body = await boom.json();
      assert.doesNotMatch(body.message, /secret-cluster|10\.0\.0\.5/, 'driver details must not leak');

      const cast = await fetch(`${base}/api/cast`);
      assert.equal(cast.status, 400);

      const ok = await fetch(`${base}/api/ok`);
      assert.deepEqual(await ok.json(), { ok: true });
    });
    await new Promise((resolve) => setImmediate(resolve));
    assert.equal(unhandled.length, 0);
  } finally {
    process.off('unhandledRejection', onUnhandled);
  }
});

test('every API route handler is wrapped so async failures reach the error handler', () => {
  const app = require('../src/app');
  const unprotected = [];
  (function walk(stack) {
    for (const layer of stack) {
      if (layer.route) {
        for (const step of layer.route.stack) {
          const fn = step.handle;
          const isAsync = fn.constructor && fn.constructor.name === 'AsyncFunction';
          if (isAsync && !fn.__dsbAsyncWrapped) unprotected.push(`${layer.route.path} (${fn.name || 'anonymous'})`);
        }
      } else if (layer.handle && layer.handle.stack) {
        walk(layer.handle.stack);
      }
    }
  })(app._router.stack);
  assert.deepEqual(unprotected, []);
});

test('error classification keeps client errors useful and hides unexpected server internals', () => {
  assert.equal(classify({ type: 'entity.parse.failed', status: 400 }).status, 400);
  assert.equal(classify({ code: 11000 }).status, 409);
  assert.equal(classify({ name: 'ValidationError', errors: { email: { message: 'Email is required' } } }).message, 'Email is required');
  assert.deepEqual(classify(Object.assign(new Error('Not allowed here'), { status: 403 })), { status: 403, message: 'Not allowed here' });
  const internal = classify(new Error('TypeError: cannot read properties of undefined (reading "x")'));
  assert.equal(internal.status, 500);
  assert.doesNotMatch(internal.message, /TypeError/);
});
