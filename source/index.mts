import * as Either from "Either";
import assert from "node:assert";

const ErrorTooLong = "ErrorTooLong";
const ErrorTooShort = "ErrorTooShort";

function validateLengthMin(length: number) {
  return function (value: string) {
    return length <= value.length
      ? Either.right(value)
      : Either.left(ErrorTooShort);
  };
}

function validateLengthMax(length: number) {
  return function (value: string) {
    return length >= value.length
      ? Either.right(value)
      : Either.left(ErrorTooLong);
  };
}
