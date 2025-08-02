import * as Either from "Either";

import "./telephone.mjs";

export const ErrorTooLong = "ErrorTooLong" as const;
export const ErrorTooShort = "ErrorTooShort" as const;

export function validateLengthMin(length: number) {
  return function (value: string) {
    return length <= value.length
      ? Either.right(value)
      : Either.left(ErrorTooShort);
  };
}

export function validateLengthMax(length: number) {
  return function (value: string) {
    return length >= value.length
      ? Either.right(value)
      : Either.left(ErrorTooLong);
  };
}

const ALPHA2 = ["NG", "CM", "US"] as const;
type Alpha2 = (typeof ALPHA2)[number];

export const ErrorInvalidAlpha2 = "ErrorInvalidAlpha2" as const;

export function validateAlpha2(value: string) {
  if (ALPHA2.includes(value as Alpha2)) {
    return Either.right(value as Alpha2);
  }

  return Either.left(ErrorInvalidAlpha2);
}

export const ErrorTelephone: Readonly<{ [K in Alpha2]: `ErrorInvalid${K}` }> = {
  NG: "ErrorInvalidNG",
  CM: "ErrorInvalidCM",
  US: "ErrorInvalidUS",
};

const RegexTelephone: Readonly<Record<Alpha2, RegExp>> = {
  NG: /^(?:\+234|0)[789][01]\d{8}$/,
  CM: /^(?:\+237|0)[2368]\d{7}$/,
  US: /^(?:\+1)?(?:\(\d{3}\)|\d{3})[- ]?\d{3}[- ]?\d{4}$/,
};

export function validateTelephone(value: string) {
  return function (alpha2: Alpha2) {
    const valid = RegexTelephone[alpha2].test(value);
    return valid ? Either.right(value) : Either.left(ErrorTelephone[alpha2]);
  };
}

const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const ErrorInvalidEmail = "ErrorInvalidEmail" as const;

export function validateEmail(value: string) {
  return regexEmail.test(value)
    ? Either.right(value)
    : Either.left(ErrorInvalidEmail);
}

const regexSpecialCharactersPresent = /[^A-Za-z0-9\s]/;
export const ErrorSpecialCharactersAbsent = "ErrorSpecialCharactersAbsent";

export function validateSpecialCharactersPresent(value: string) {
  return regexSpecialCharactersPresent.test(value)
    ? Either.right(value)
    : Either.left(ErrorSpecialCharactersAbsent);
}

const regexSpecialCharactersAbsent = /^[\p{L}\s-]+$/u;
export const ErrorSpecialCharactersPresent = "ErrorSpecialCharactersPresent";

export function validateSpecialCharactersAbsent(value: string) {
  return regexSpecialCharactersAbsent.test(value)
    ? Either.right(value)
    : Either.left(ErrorSpecialCharactersPresent);
}
