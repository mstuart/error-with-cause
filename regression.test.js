import test from "ava";
import { createErrorClass, isErrorWithCode } from "./index.js";

test("coded native errors match without a serialization method", (t) => {
  const error = Object.assign(new Error("read failed"), { code: "EIO" });
  t.true(isErrorWithCode(error, "EIO"));
  t.is(error.toJSON, undefined);
});

test("a getter-backed cause is read once and passed unchanged to the parent", (t) => {
  let reads = 0;
  let parentCause;
  class Parent extends Error {
    constructor(message, options) {
      super(message, options);
      parentCause = options.cause;
    }
  }
  const CustomError = createErrorClass("CustomError", "ERR_CUSTOM", {
    parent: Parent,
  });
  const cause = new Error("root cause");
  const error = new CustomError("wrapper", {
    get cause() {
      reads += 1;
      return reads === 1 ? cause : undefined;
    },
  });

  t.is(reads, 1);
  t.is(parentCause, cause);
  t.is(error.cause, cause);
});
