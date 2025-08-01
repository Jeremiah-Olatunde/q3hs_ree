import assert from "node:assert";

import * as Either from "Either";
import * as Function from "Function";

const ErrorTooLong = "ErrorTooLong" as const;
const ErrorTooShort = "ErrorTooShort" as const;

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

const ALPHA2 = ["NG", "CM", "US"] as const;
type Alpha2 = (typeof ALPHA2)[number];

const ErrorInvalidAlpha2 = "ErrorInvalidAlpha2" as const;

function validateAlpha2(value: string) {
  if (ALPHA2.includes(value as Alpha2)) {
    return Either.right(value as Alpha2);
  }

  return Either.left(ErrorInvalidAlpha2);
}

const ErrorTelephone: Readonly<{ [K in Alpha2]: `ErrorInvalid${K}` }> = {
  NG: "ErrorInvalidNG",
  CM: "ErrorInvalidCM",
  US: "ErrorInvalidUS",
};

const RegexTelephone: Readonly<Record<Alpha2, RegExp>> = {
  NG: /^(?:\+234|0)[789][01]\d{8}$/,
  CM: /^(?:\+237|0)[2368]\d{7}$/,
  US: /^(?:\+1)?(?:\(\d{3}\)|\d{3})[- ]?\d{3}[- ]?\d{4}$/,
};

function validateTelephone(value: string) {
  return function (alpha2: Alpha2) {
    const valid = RegexTelephone[alpha2].test(value);
    return valid ? Either.right(value) : Either.left(ErrorTelephone[alpha2]);
  };
}

const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ErrorInvalidEmail = "ErrorInvalidEmail" as const;

function validateEmail(value: string) {
  return regexEmail.test(value)
    ? Either.right(value)
    : Either.left(ErrorInvalidEmail);
}

const regexSpecialCharactersPresent = /[^A-Za-z0-9\s]/;
const ErrorSpecialCharactersAbsent = "ErrorSpecialCharactersAbsent";

function validateSpecialCharactersPresent(value: string) {
  return regexSpecialCharactersPresent.test(value)
    ? Either.right(value)
    : Either.left(ErrorSpecialCharactersAbsent);
}

const regexSpecialCharactersAbsent = /^[\p{L}\s-]+$/u;
const ErrorSpecialCharactersPresent = "ErrorSpecialCharactersPresent";

function validateSpecialCharactersAbsent(value: string) {
  return regexSpecialCharactersAbsent.test(value)
    ? Either.right(value)
    : Either.left(ErrorSpecialCharactersPresent);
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

{
  const actual = Function.pipe(
    Either.of("NG"),
    Either.flatMap(validateAlpha2),
    Either.flatMap(validateTelephone("+2348178917635")),
  );

  const expected = Either.right("+2348178917635");

  assert.deepStrictEqual(actual, expected);
}

{
  const actual = Function.pipe(
    Either.of("SA"),
    Either.flatMap(validateAlpha2),
    Either.flatMap(validateTelephone("+2348178917635")),
  );

  const expected = Either.left(ErrorInvalidAlpha2);

  assert.deepStrictEqual(actual, expected);
}

{
  const actual = Function.pipe(
    Either.of("US"),
    Either.flatMap(validateAlpha2),
    Either.flatMap(validateTelephone("+2348178917635")),
  );

  const expected = Either.left(ErrorTelephone["US"]);

  assert.deepStrictEqual(actual, expected);
}

{
  const actual = Function.pipe(
    Either.of("jolatunde@luminara.io"),
    Either.flatMap(validateEmail),
  );

  const expected = Either.right("jolatunde@luminara.io");

  assert.deepStrictEqual(actual, expected);
}

{
  const actual = Function.pipe(
    Either.of("jolatundeluminara.io"),
    Either.flatMap(validateEmail),
  );

  const expected = Either.left(ErrorInvalidEmail);

  assert.deepStrictEqual(actual, expected);
}

{
  const actual = Function.pipe(Either.of(""), Either.flatMap(validateEmail));

  const expected = Either.left(ErrorInvalidEmail);

  assert.deepStrictEqual(actual, expected);
}

{
  const actual = validateSpecialCharactersAbsent("Jeremiah Olatunde");
  const expected = Either.right("Jeremiah Olatunde");
  assert.deepStrictEqual(actual, expected);
}

{
  const actual = validateSpecialCharactersAbsent("john-doe");
  const expected = Either.right("john-doe");
  assert.deepStrictEqual(actual, expected);
}

{
  const actual = validateSpecialCharactersAbsent("James Makes Money$");
  const expected = Either.left(ErrorSpecialCharactersPresent);
  assert.deepStrictEqual(actual, expected);
}

{
  const actual = validateSpecialCharactersPresent("James Makes Money$");
  const expected = Either.right("James Makes Money$");
  assert.deepStrictEqual(actual, expected);
}

{
  const actual = validateSpecialCharactersPresent("James Makes Money");
  const expected = Either.left(ErrorSpecialCharactersAbsent);
  assert.deepStrictEqual(actual, expected);
}
