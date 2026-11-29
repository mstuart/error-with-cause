import { expectError, expectType } from "tsd";
import {
  createErrorClass,
  type ErrorWithCode,
  type ErrorWithCodeConstructor,
  isErrorWithCode,
} from "./index.js";

const notFoundError = createErrorClass("NotFoundError", "ERR_NOT_FOUND");
expectType<ErrorWithCodeConstructor>(notFoundError);

const error = new notFoundError("not found"); // eslint-disable-line new-cap
expectType<ErrorWithCode>(error);
expectType<string>(error.code);
expectType<string>(error.message);
expectType<string>(error.name);

const json = error.toJSON();
expectType<string>(json.name);
expectType<string>(json.code);
expectType<string>(json.message);

// With options
const errorWithData = new notFoundError("not found", {
  cause: new Error("root"),
  data: { id: 1 },
}); // eslint-disable-line new-cap
expectType<ErrorWithCode>(errorWithData);

// IsErrorWithCode type guard
const unknown_: unknown = new notFoundError("test"); // eslint-disable-line new-cap
if (isErrorWithCode(unknown_, "ERR_NOT_FOUND")) {
  expectType<Error & { readonly code: "ERR_NOT_FOUND" }>(unknown_);
  expectType<"ERR_NOT_FOUND">(unknown_.code);
  expectError(unknown_.toJSON());
}

declare const dynamicCode: string;
if (isErrorWithCode(unknown_, dynamicCode)) {
  expectType<string>(unknown_.code);
}

// With parent class
const customParent = createErrorClass("ParentError", "ERR_PARENT", {
  parent: TypeError,
});
expectType<ErrorWithCodeConstructor>(customParent);
