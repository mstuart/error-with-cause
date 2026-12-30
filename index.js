import { serialize } from "error-serialize";

/**
Create a custom error class with a specific name and error code.

@param {string} name - Value assigned to `error.name`, shown in stack traces.
@param {string} code - Stable machine-readable identifier assigned to `error.code`, for branching without matching on message text.
@param {object} [options] - Options for the error class.
@param {new (message: string, options?: {cause?: unknown}) => Error} [options.parent] - The parent error class to extend.
@returns {(...arguments_: unknown[]) => unknown} A custom error class.
*/
export function createErrorClass(name, code, options = {}) {
  const Parent = options.parent ?? Error;

  class CustomError extends Parent {
    constructor(message, errorOptions = {}) {
      const { cause, data } = errorOptions;
      super(message, cause === undefined ? undefined : { cause });
      this.name = name;
      this.code = code;

      if (data !== undefined) {
        this.data = data;
      }

      if (cause !== undefined) {
        this.cause = cause;
      }
    }

    toJSON() {
      const json = {
        code: this.code,
        message: this.message,
        name: this.name,
        stack: this.stack,
      };

      const { data, cause } = this;
      if (data !== undefined) {
        json.data = data;
      }

      if (cause !== undefined) {
        json.cause = cause instanceof Error ? serialize(cause) : cause;
      }

      return json;
    }
  }

  Object.defineProperty(CustomError, "name", { value: name });

  return CustomError;
}

/**
Check if an error has a specific error code.

@param {unknown} error - The error to check.
@param {string} code - The error code to match.
@returns {boolean} True if the error has the given code.
*/
export function isErrorWithCode(error, code) {
  return error instanceof Error && /** @type {unknown} */ (error).code === code;
}
