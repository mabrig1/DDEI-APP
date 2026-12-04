const express = require('express');

// Express 4 does not forward rejected promises from async route handlers to
// the error middleware — an unhandled rejection leaves the request hanging
// until the platform kills the connection (browser sees "Failed to fetch"),
// and on Node 15+ it terminates the whole process, taking every other
// in-flight request down with it. Wrap async handlers so every rejection
// reaches errorHandler as JSON.
function asyncHandler(fn) {
  if (fn && fn.__dsbAsyncWrapped) return fn;
  function wrapped(req, res, next) {
    Promise.resolve(fn(req, res, next)).catch(next);
  }
  wrapped.__dsbAsyncWrapped = true;
  Object.defineProperty(wrapped, 'name', { value: fn.name || 'asyncHandler' });
  return wrapped;
}

const ROUTE_METHODS = ['get', 'post', 'put', 'patch', 'delete', 'all'];

// Error middleware (4 arguments) and nested routers must be passed through
// untouched; every other handler is wrapped so a thrown error or rejected
// promise becomes a JSON error response instead of a crash.
function wrapHandler(handler) {
  if (Array.isArray(handler)) return handler.map(wrapHandler);
  if (typeof handler !== 'function' || handler.length === 4 || typeof handler.handle === 'function') return handler;
  return asyncHandler(handler);
}

// Drop-in replacement for express.Router() whose route handlers are all
// error-safe, so a new async controller cannot reintroduce the crash.
function asyncRouter(options) {
  const router = express.Router(options);
  for (const method of ROUTE_METHODS) {
    const original = router[method].bind(router);
    router[method] = (path, ...handlers) => original(path, ...handlers.map(wrapHandler));
  }
  return router;
}

module.exports = { asyncHandler, asyncRouter };
