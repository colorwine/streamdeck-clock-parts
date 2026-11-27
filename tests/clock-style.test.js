import assert from "node:assert/strict";
import test from "node:test";
import { renderClockImage } from "../test-bin/clock-image.js";
import { getClockStyle } from "../test-bin/clock-style.js";

function decodeImage(imageData) {
	return decodeURIComponent(imageData.slice("data:image/svg+xml,".length));
}

test("renders hour, minute, and second with their requested typography and opacity", () => {
	const hour = decodeImage(renderClockImage("16", getClockStyle("hour")));
	const minute = decodeImage(renderClockImage("24", getClockStyle("minute")));
	const second = decodeImage(renderClockImage("28", getClockStyle("second")));

	assert.match(hour, /font-family="Impact"/);
	assert.match(hour, /font-size="104"/);
	assert.match(hour, /fill="#FFFFFF" opacity="1"/);
	assert.match(hour, /x="72" y="105.28" text-anchor="middle" style="text-anchor:middle"/);
	assert.match(minute, /font-size="104"/);
	assert.match(second, /font-size="104"/);
	assert.match(minute, /fill="#FFFFFF" opacity="0.75"/);
	assert.match(second, /fill="#FFFFFF" opacity="0.5"/);
});
