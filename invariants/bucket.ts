export function acceptWager(
  bucket: Bucket,
  input: { wager: bigint; nowTs: number },
): { gate: GateResult; bucket: Bucket } {
  const gate = canRequest(bucket, input);
  if (!gate.ok) return { gate, bucket };
  return {
    gate,
    bucket: consume(bucket, { nowTs: input.nowTs, source: gate.source }),
  };
}

/** Seconds until the next free refill. Zero at and after refillAt. */
export function secondsUntilRefill(bucket: Bucket, nowTs: number): number {
  if (!Number.isInteger(nowTs) || nowTs < 0) throw new Error("bad nowTs");
  const left = bucket.refillAt - nowTs;
  return left > 0 ? left : 0;
}

/** Free plus paid after applying a due refill. Does not spend a credit. */
export function creditsOnHand(bucket: Bucket, nowTs: number): number {
  const live = maybeRefill(bucket, nowTs);
  return live.freeCredits + live.paidCredits;
}
