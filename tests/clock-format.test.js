import assert from "node:assert/strict";
import test from "node:test";
import { formatClockPart } from "../test-bin/clock-format.js";

const date = new Date("2024-01-02T03:04:05.123Z");

test("formats each clock part and renders date on two lines", () => {
	assert.equal(formatClockPart(date, "hour", { timeZone: "UTC" }), "03");
	assert.equal(formatClockPart(date, "minute", { timeZone: "UTC" }), "04");
	assert.equal(formatClockPart(date, "second", { timeZone: "UTC" }), "05");
	assert.equal(formatClockPart(date, "date", { timeZone: "UTC" }), "02\n01");
});

test("rejects an invalid time zone rather than silently using local time", () => {
	assert.throws(
		() => formatClockPart(date, "hour", { timeZone: "Not/A_Timezone" }),
		RangeError,
	);
});
