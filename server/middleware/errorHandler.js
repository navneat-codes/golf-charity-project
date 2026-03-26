export function notFoundHandler(req, res) {
  res.status(404).json({ error: `Route not found: ${req.method} ${req.originalUrl}` });
}

export function errorHandler(err, req, res, next) {
  console.error("Request failed:", err);

  if (res.headersSent) {
    return next(err);
  }

  return res.status(500).json({
    error: err?.message || "Internal server error",
  });
}
