export type ErrorWithCode<C extends string = string> = {
  readonly name: string;
  readonly code: C;
  readonly message: string;
  readonly data?: unknown;
  readonly cause?: unknown;
  readonly stack?: string;

  toJSON: () => {
    // eslint-disable-line @typescript-eslint/naming-convention
    name: string;
    code: C;
    message: string;
    stack?: string;
    data?: unknown;
    cause?: unknown;
  };
} & Error;

export type ErrorWithCodeConstructor<C extends string = string> = new (
  message: string,
  options?: { cause?: unknown; data?: unknown }
) => ErrorWithCode<C>;

export interface CreateErrorClassOptions {
  /**
	The parent error class to extend.

	@default Error
	*/
  readonly parent?: new (
    message: string,
    options?: { cause?: unknown }
  ) => Error;
}

/**
Create a custom error class with a specific name and error code.

@param name - Value assigned to `error.name`, shown in stack traces.
@param code - Stable machine-readable identifier assigned to `error.code`, for branching without matching on message text.
@param options - Options for the error class.
@returns A custom error class constructor.

@example
```
import {createErrorClass} from 'error-with-cause';

const NotFoundError = createErrorClass('NotFoundError', 'ERR_NOT_FOUND');
throw new NotFoundError('User not found', {data: {userId: 123}});
```
*/
export function createErrorClass<C extends string>(
  name: string,
  code: C,
  options?: CreateErrorClassOptions
): ErrorWithCodeConstructor<C>;

/**
Check if an error has a specific error code.

@param error - The error to check.
@param code - The error code to match.
@returns True if the error has the given code.

@example
```
import {createErrorClass, isErrorWithCode} from 'error-with-cause';

const NotFoundError = createErrorClass('NotFoundError', 'ERR_NOT_FOUND');
const error = new NotFoundError('missing');

isErrorWithCode(error, 'ERR_NOT_FOUND');
//=> true
```
*/
export function isErrorWithCode<C extends string>(
  error: unknown,
  code: C
): error is Error & { readonly code: C };
