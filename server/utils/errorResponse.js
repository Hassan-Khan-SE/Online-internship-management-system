// Custom error class so controllers can throw errors with a specific
// HTTP status code, which the central error handler middleware reads.
class ErrorResponse extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
  }
}

module.exports = ErrorResponse;
