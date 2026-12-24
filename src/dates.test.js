process.env.TZ = "Asia/Singapore";
import test from "node:test";
import assert from "node:assert/strict";
import { addDays, isFriday, daysToFriday } from "./dates.js";

test("day arithmetic holds east of UTC", () => {
  assert.equal(addDays("2026-12-24", 1), "2026-12-25");
  assert.equal(addDays("2026-12-24", -1), "2026-12-23");
  assert.equal(addDays("2026-12-31", 1), "2027-01-01");
  assert.ok(isFriday("2026-12-25"));
  assert.equal(daysToFriday("2026-12-24"), 1);
  assert.equal(daysToFriday("2026-12-26"), 6);
});
