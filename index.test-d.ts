import { expectError, expectType } from "tsd";
import type { ErrorWithCode, ErrorWithCodeConstructor } from "./index.js";
import { createErrorClass, isErrorWithCode } from "./index.js";

const notFoundError = createErrorClass("NotFoundError", "ERR_NOT_FOUND");
expectType<ErrorWithCodeConstructor<"ERR_NOT_FOUND">>(notFoundError);

const error = new notFoundError("not found"); // eslint-disable-line new-cap
expectType<ErrorWithCode<"ERR_NOT_FOUND">>(error);
expectType<"ERR_NOT_FOUND">(error.code);
expectType<string>(error.message);
expectType<string>(error.name);

const json = error.toJSON();
expectType<string>(json.name);
expectType<"ERR_NOT_FOUND">(json.code);
expectType<string>(json.message);

// With options
const errorWithData = new notFoundError("not found", {
  cause: new Error("root"),
  data: { id: 1 },
}); // eslint-disable-line new-cap
expectType<ErrorWithCode<"ERR_NOT_FOUND">>(errorWithData);

// IsErrorWithCode type guard
const unknown_: unknown = new notFoundError("test"); // eslint-disable-line new-cap
if (isErrorWithCode(unknown_, "ERR_NOT_FOUND")) {
  expectType<Error & { readonly code: "ERR_NOT_FOUND" }>(unknown_);
  expectType<"ERR_NOT_FOUND">(unknown_.code);
  expectError(unknown_.toJSON());
}

declare const dynamicCode: string;
const DynamicError = createErrorClass("DynamicError", dynamicCode);
expectType<ErrorWithCodeConstructor>(DynamicError);
expectType<string>(new DynamicError("dynamic").code);
if (isErrorWithCode(unknown_, dynamicCode)) {
  expectType<string>(unknown_.code);
}

// With parent class
const customParent = createErrorClass("ParentError", "ERR_PARENT", {
  parent: TypeError,
});
expectType<ErrorWithCodeConstructor<"ERR_PARENT">>(customParent);

class ParentError extends Error {
  constructor(message: string, options?: { cause?: unknown }) {
    super(message, options);
  }
}

const CustomChild = createErrorClass("ChildError", "ERR_CHILD", {
  parent: ParentError,
});
expectType<ErrorWithCode<"ERR_CHILD">>(new CustomChild("child"));
