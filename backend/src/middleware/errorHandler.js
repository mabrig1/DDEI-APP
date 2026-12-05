function notFound(req, res) {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
}

// Translate known failure types into honest client errors, and never echo raw
// database/driver messages (which can leak collection names, query shapes or
// connection details) for unexpected server errors.
function classify(err) {
  if (err && err.type === 'entity.parse.failed') return { status: 400, message: 'The request body is not valid JSON.' };
  if (err && err.type === 'entity.too.large') return { status: 413, message: 'The request is too large.' };
  if (err && err.name === 'CastError') return { status: 400, message: 'Invalid identifier in request.' };
  if (err && err.name === 'ValidationError') {
    const first = Object.values(err.errors || {})[0];
    return { status: 400, message: (first && first.message) || 'Some details are invalid.' };
  }
  if (err && err.code === 11000) return { status: 409, message: 'This record already exists.' };
  if (err && (err.name === 'MongooseServerSelectionError' || err.name === 'MongoNetworkError' ||
      /buffering timed out|ECONNREFUSED|ENOTFOUND/.test(String(err.message || '')))) {
    return { status: 503, message: 'The service is temporarily unavailable. Please try again in a moment.' };
  }
  const status = Number(err && (err.status || err.statusCode)) || 500;
  if (status >= 400 && status < 500) return { status, message: (err && err.message) || 'Request failed' };
  return { status: status >= 500 && status < 600 ? status : 500, message: 'Something went wrong on our side. Please try again.' };
}

function errorHandler(err, req, res, next) {
  const { status, message } = classify(err);
  if (status >= 500) console.error(err);
  if (res.headersSent) return next(err);
  res.status(status).json({ message });
}

module.exports = { notFound, errorHandler, classify };
