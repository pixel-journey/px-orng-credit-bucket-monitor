import assert from "node:assert/strict";
import test from "node:test";
import { emptyBucket, maybeRefill } from "./bucket.ts";

const DAPP = "pxrngdapp";

test("a refill replaces 50 free credits with 10, and a missed day does not pay twice", () => {
  const bucket = {
    ...emptyBucket(DAPP, 0),
    freeCredits: 50,
    refillAmount: 10,
    refillAt: 1000,
  };
  assert.equal(maybeRefill(bucket, 999).freeCredits, 50);
  assert.equal(maybeRefill(bucket, 1000).freeCredits, 10);
  assert.equal(maybeRefill(bucket, 1000 + 86400).freeCredits, 10);
});
