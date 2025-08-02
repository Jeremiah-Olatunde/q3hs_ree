import * as Either from "Either";

export const ERROR_ALPHA_CODE = "ERROR_ALPHA_CODE" as const;
export const ERROR_TELEPHONE_NG = "ERROR_TELEPHONE_NG" as const;
export const ERROR_TELEPHONE_CM = "ERROR_TELEPHONE_CM" as const;

const BRAND_ALPHA_CODE = Symbol("ALPHA_CODE");
type BrandAlphaCode = typeof BRAND_ALPHA_CODE;

type AlphaCodeNG = "NG" & Readonly<{ [BRAND_ALPHA_CODE]: "NG" }>;
type AlphaCodeCM = "CM" & Readonly<{ [BRAND_ALPHA_CODE]: "CM" }>;
type AlphaCode = AlphaCodeNG | AlphaCodeCM;
type AlphaCodeId<A extends AlphaCode> = A[BrandAlphaCode];

export const NG = "NG" as AlphaCodeNG;
export const CM = "CM" as AlphaCodeCM;
export const ALPHA_CODES: readonly AlphaCode[] = [CM, NG];

export function toString<T extends AlphaCode>(code: T): T[BrandAlphaCode] {
  return code;
}

export function fromString(value: string) {
  const code = value as AlphaCode;
  const valid = ALPHA_CODES.includes(code);
  return valid ? Either.right(code) : Either.left(ERROR_ALPHA_CODE);
}

const BRAND_TELEPHONE: unique symbol = Symbol("TELEPHONE");
type BrandTelephone = typeof BRAND_TELEPHONE;

type TelephoneNG = string & Readonly<{ [BRAND_TELEPHONE]: "NG" }>;
type TelephoneCM = string & Readonly<{ [BRAND_TELEPHONE]: "CM" }>;
type Telephone = TelephoneNG | TelephoneCM;
type FromCode<T extends AlphaCodeId<AlphaCode>> = T extends "NG"
  ? TelephoneNG
  : T extends "CM"
    ? TelephoneCM
    : never;

export const empty: Either.Either<"ERROR_TELEPHONE", Telephone> = Either.left(
  "ERROR_TELEPHONE" as const,
);

type ConfigRegExp = Readonly<{
  [K in AlphaCodeId<AlphaCode>]: RegExp;
}>;

const CONFIG_REGEXP: ConfigRegExp = {
  NG: /^(?:\+234|0)[789][01]\d{8}$/,
  CM: /^(?:\+237|0)[2368]\d{7}$/,
};

type ConfigError = Readonly<{
  [K in AlphaCodeId<AlphaCode>]: `ERROR_TELEPHONE_${K}`;
}>;

const CONFIG_ERROR: ConfigError = {
  NG: ERROR_TELEPHONE_NG,
  CM: ERROR_TELEPHONE_CM,
};

export function validateTelephone(value: string) {
  return function <T extends AlphaCode>(
    code: T,
  ): Either.Either<ConfigError[AlphaCodeId<T>], FromCode<AlphaCodeId<T>>> {
    const index = toString(code);
    const error = CONFIG_ERROR[index];
    const regex = CONFIG_REGEXP[index];

    if (regex.test(value)) {
      const telephone = value as FromCode<AlphaCodeId<T>>;
      return Either.right(telephone);
    }

    return Either.left(error);
  };
}
