<div align="center">
  <img
    src="docs/assets/logo.svg"
    alt="error-with-cause — Create typed error classes with error codes, cause chains, and type guards"
    width="720"
  >
</div>

<p align="center">
  <strong
    >Create typed error classes with error codes, cause chains, and type
    guards</strong
  >
</p>

<p align="center">
  <a
    href="https://github.com/mstuart/error-with-cause/actions/workflows/main.yml"
    ><img
      src="https://github.com/mstuart/error-with-cause/actions/workflows/main.yml/badge.svg"
      alt="CI"
    ></a
  >
  <a href="LICENSE"
    ><img
      src="https://img.shields.io/badge/license-MIT-blue.svg"
      alt="License: MIT"
    ></a
  >
  <a href="https://www.npmjs.com/package/error-with-cause"
    ><img
      src="https://img.shields.io/npm/v/error-with-cause?label=npm"
      alt="npm"
    ></a
  >
  <a href="https://deepwiki.com/mstuart/error-with-cause"
    ><img src="https://deepwiki.com/badge.svg" alt="Ask DeepWiki"></a
  >
  <a href="https://socket.dev/npm/package/error-with-cause"
    ><img
      src="https://socket.dev/api/badge/npm/package/error-with-cause"
      alt="Socket"
    ></a
  >
  <img
    src="https://img.shields.io/badge/node-%E2%89%A520-339933.svg"
    alt="Node 20+"
  >
</p>

---

## Install

```sh
npm install error-with-cause
```

## Usage

```js
import { createErrorClass, isErrorWithCode } from "error-with-cause";

const NotFoundError = createErrorClass("NotFoundError", "ERR_NOT_FOUND");

try {
  throw new NotFoundError("User not found", {
    data: { userId: 123 },
    cause: new Error("DB lookup failed"),
  });
} catch (error) {
  if (isErrorWithCode(error, "ERR_NOT_FOUND")) {
    console.log(error.code); // 'ERR_NOT_FOUND'
    console.log(error.message); // 'User not found'
  }
}
```

## API

### createErrorClass(name, code, options?)

Returns a custom error class constructor.
TypeScript preserves a literal error code on both the created error and its
`toJSON()` result, enabling typed comparisons without assertions.
The serialized result retains defined `data` and non-Error `cause` values,
including `false`, `0`, empty strings and `null`. Undefined optional values
are omitted.

#### name

Type: `string`

The error class name.

#### code

Type: `string`

The error code.

#### options

Type: `object`

##### parent

Type: `new (message: string, options?: { cause?: unknown }) => Error`\
Default: `Error`

The parent error class to extend, including custom `Error` subclasses that
accept a message and optional cause options.

### isErrorWithCode(error, code)

Type guard that returns `true` if `error` is an `Error` with a matching `.code` property.

The guard guarantees only `Error` and its string `code`. Other coded errors, such as native Node.js errors, need not have `data` or `toJSON()`; those members belong to errors created by `createErrorClass`.

## Related

- [error-serialize](https://github.com/mstuart/error-serialize) - Serialize errors to plain objects

## License

MIT
