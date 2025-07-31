import assert from "node:assert";

function identity<T>(value: T): T {
  return value;
}

{
  const expected: number = 42;
  const actual: number = identity(expected);
  assert.strictEqual(actual, expected);
}
