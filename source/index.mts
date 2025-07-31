import * as Array from "Array";
import * as Either from "Either";
import * as Function from "Function";
import * as IO from "IO";
import * as Random from "Random";

type ErrorEmptyArray = "ErrorEmptyArray";
const ErrorEmptyArray = () => "ErrorEmptyArray" as const;

type SafeHeadResult<T> = Either.Either<ErrorEmptyArray, T>;

export function isNonEmpty<T>(xs: readonly T[]): xs is readonly [T, ...T[]] {
  return 0 < xs.length;
}

export function safeHead<T>(xs: readonly T[]): SafeHeadResult<T> {
  if (isNonEmpty(xs)) {
    const [head] = xs;
    return Either.right(head);
  }

  return Either.left(ErrorEmptyArray());
}

{
  const actual = Function.pipe(
    Array.replicate(10, Random.randomInt(0, 10)),
    IO.sequenceArray,
    IO.map(safeHead),
    IO.execute,
  );

  console.log(actual);
}
