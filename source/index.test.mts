import * as Either from "Either";
import * as Function from "Function";

import {
  ErrorInvalidAlpha2,
  ErrorInvalidEmail,
  ErrorSpecialCharactersAbsent,
  ErrorSpecialCharactersPresent,
  ErrorTelephone,
  ErrorTooLong,
  ErrorTooShort,
  validateAlpha2,
  validateEmail,
  validateLengthMax,
  validateLengthMin,
  validateSpecialCharactersAbsent,
  validateSpecialCharactersPresent,
  validateTelephone,
} from "./index.mjs";
import assert from "assert";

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
