import * as Alt from "fp-ts/Alt";
import * as Either from "Either";

import * as NonEmptyArray from "fp-ts/ReadonlyNonEmptyArray";
import * as Option from "fp-ts/Option";
import * as Function from "fp-ts/function";

import * as AlphaCode from "./telephone.mjs";

{
  const attempt = NonEmptyArray.fromReadonlyArray(AlphaCode.ALPHA_CODES);

  const validate = AlphaCode.validateTelephone("+234818917635");
  const inspect = Function.pipe(
    attempt,
    Option.map((codes) => {
      const validated = NonEmptyArray.map(validate)(codes);
      const head = NonEmptyArray.head(validated);
      const tail = NonEmptyArray.tail(validated);
      return Alt.altAll(Either.Alt)(head)(tail);
    }),
  );

  console.log(inspect);
}
