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

{
  const value = "hello world";
  const expected = Either.right(value);
  const actual = validateLengthMin(5)(value);
  assert.deepStrictEqual(actual, expected);
}

{
  const value = "good";
  const expected = Either.left(ErrorTooShort);
  const actual = validateLengthMin(5)(value);
  assert.deepStrictEqual(actual, expected);
}

{
  const value = "goodbye mars";
  const expected = Either.left(ErrorTooLong);
  const actual = validateLengthMax(3)(value);
  assert.deepStrictEqual(actual, expected);
}
