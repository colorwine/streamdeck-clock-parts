import assert from "node:assert/strict";
import test from "node:test";
import { renderClockImage } from "../test-bin/clock-image.js";

test("renders transparent styled text and escapes font and clock content", () => {
	const imageData = renderClockImage('03 & "PM"\n01', {
		fontFamily: 'Arial & "Display"',
		fontSize: 24,
		textColor: "#123ABC",
	});
	assert.match(imageData, /^data:image\/svg\+xml,/);
	const image = decodeURIComponent(imageData.slice("data:image/svg+xml,".length));

	assert.match(image, /fill="#123ABC"/);
	assert.match(image, /font-family="Arial &amp; &quot;Display&quot;"/);
	assert.match(image, /font-size="48"/);
	assert.match(image, /03 &amp; &quot;PM&quot;/);
	assert.match(image, /<text x="72" y="59.76" text-anchor="middle" style="text-anchor:middle" font-family="Arial &amp; &quot;Display&quot;" font-size="48" font-weight="400" textLength="136" lengthAdjust="spacingAndGlyphs">03/);
	assert.match(image, /<text x="72" y="114.96" text-anchor="middle" style="text-anchor:middle" font-family="Arial &amp; &quot;Display&quot;" font-size="48" font-weight="400">01<\/text>/);
	assert.match(image, /<line x1="48" y1="72" x2="96" y2="72" stroke="#123ABC" stroke-width="2" \/>/);
	assert.doesNotMatch(image, /<rect/);
});
