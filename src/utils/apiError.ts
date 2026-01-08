export class AppError extends Error {
  public statusCode: number;

  constructor(message: string, statusCode = 400) {
    super(message);
    this.statusCode = statusCode;

    // Fix prototype chain (important for instanceof)
    Object.setPrototypeOf(this, AppError.prototype);
  }
}
