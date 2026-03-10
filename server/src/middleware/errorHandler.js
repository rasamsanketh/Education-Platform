// Centralized error handler - returns consistent JSON { success:false, message, details? }
function errorHandler(err, req, res, next) {
  console.error(err);
  const status = err.status || 500;
  const message = err.message || 'Server Error';
  const response = { success: false, message };
  // include validation errors if present
  if (err.errors) response.errors = err.errors;
  res.status(status).json(response);
}

module.exports = errorHandler;
