export const ERROR_ALPHA_CODE = "ERROR_ALPHA_CODE";
export const ERROR_TELEPHONE_NG = "ERROR_TELEPHONE_NG";
export const ERROR_TELEPHONE_CM = "ERROR_TELEPHONE_CM";

const BRAND_ALPHA_CODE = Symbol("ALPHA_CODE");
type BrandAlphaCode = typeof BRAND_ALPHA_CODE;

type AlphaCodeNG = "NG" & Readonly<{ [BRAND_ALPHA_CODE]: "NG" }>;
type AlphaCodeCM = "CM" & Readonly<{ [BRAND_ALPHA_CODE]: "CM" }>;
type AlphaCode = AlphaCodeNG | AlphaCodeCM;

type ToString<A extends AlphaCode> = A[BrandAlphaCode];

const NG = "NG" as AlphaCodeNG;
const CM = "CM" as AlphaCodeCM;
export const ALPHA_CODES: readonly AlphaCode[] = [NG, CM];

export function toString<T extends AlphaCode>(code: T): T[BrandAlphaCode] {
  return code[BRAND_ALPHA_CODE];
}

type ToAlphaCode = Readonly<{
  NG: AlphaCodeNG;
  CM: AlphaCodeCM;
}>;

const TO_ALPHA_CODE: ToAlphaCode = {
  NG: NG,
  CM: CM,
};

export function fromString<C extends keyof ToAlphaCode>(
  code: C,
): ToAlphaCode[C] {
  return TO_ALPHA_CODE[code];
}
