process.env.TZ = "Asia/Singapore";
import test from "node:test";
import assert from "node:assert/strict";
import { addDays, daysBetween } from "./dates.js";

test("day arithmetic holds east of UTC", () => {
  assert.equal(addDays("2026-12-24", 1), "2026-12-25");
  assert.equal(addDays("2026-12-24", -1), "2026-12-23");
  assert.equal(addDays("2026-12-31", 1), "2027-01-01");
  assert.equal(daysBetween("2026-12-24", "2027-01-08"), 15);
  assert.equal(daysBetween("2026-12-24", "2026-12-23"), -1);
});
