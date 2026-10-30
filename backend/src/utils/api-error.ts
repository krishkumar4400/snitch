class ApiError extends Error {
  public statusCode: number;
  public errors: string[];
  public isOperational: boolean;
  public success: boolean = false;
  public data: null = null;

  constructor(
    statusCode: number,
    message = "Something went wrong",
    errors: string[] = [],
    isOperational = true,
  ) {
    super(message);

    this.name = "ApiError";
    this.statusCode = statusCode;
    this.errors = errors;
    this.isOperational = isOperational;
    this.success = false;
    this.data = null;

    Error.captureStackTrace(this, this.constructor);
  }
}

export default ApiError;
