interface APIResponseOptions<T> {
  statusCode?: number;
  message?: string;
  data?: T;
}

class APIResponse<T = null> {
  public readonly statusCode: number;
  public readonly success: boolean;
  public readonly message: string;
  public readonly data: T;

  constructor({
    statusCode = 200,
    message = "Success",
    data = null as T,
  }: APIResponseOptions<T> = {}) {
    this.statusCode = statusCode;
    this.success = statusCode >= 200 && statusCode < 300;
    this.message = message;
    this.data = data;
  }
}

export default APIResponse;
