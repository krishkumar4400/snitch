interface APIErrorOptions {
  statusCode?: number;
  message?: string;
  errors?: unknown[];
  cause?: unknown;
}

class APIError extends Error {
  public readonly statusCode: number;
  public readonly success: boolean;
  public readonly data: null;
  public readonly errors: unknown[];

  constructor({
    statusCode = 500,
    message = "Internal Server Error",
    errors = [],
    cause,
  }: APIErrorOptions = {}) {
    super(message, { cause });

    this.name = "APIError";
    this.statusCode = statusCode;
    this.success = false;
    this.data = null;
    this.errors = errors;

    // Maintain correct prototype chain
    Object.setPrototypeOf(this, new.target.prototype);

    // Capture stack trace (V8 environments)
    Error.captureStackTrace?.(this, this.constructor);
  }
}

export default APIError;
