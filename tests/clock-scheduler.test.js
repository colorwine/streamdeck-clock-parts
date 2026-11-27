import assert from "node:assert/strict";
import test from "node:test";
import { ClockScheduler } from "../test-bin/clock-scheduler.js";
import { renderClockImage } from "../test-bin/clock-image.js";
import { getClockStyle } from "../test-bin/clock-style.js";

class FakeTimerHost {
	now = Date.parse("2024-01-02T03:04:05.123Z");
	timers = new Map();
	lastDelay = 0;

	setTimeout = (callback, delay) => {
		this.lastDelay = delay;
		const timer = globalThis.setTimeout(() => undefined, 60_000);
		this.timers.set(timer, callback);
		return timer;
	};

	clearTimeout = (timer) => {
		globalThis.clearTimeout(timer);
		this.timers.delete(timer);
	};

	async fireNext() {
		const next = this.timers.entries().next().value;
		assert.ok(next);
		this.clearTimeout(next[0]);
		next[1]();
		await new Promise((resolve) => setImmediate(resolve));
	}

	dispose() {
		for (const timer of this.timers.keys()) {
			globalThis.clearTimeout(timer);
		}
		this.timers.clear();
	}
}

class FakeAction {
	image = "";
	imageWrites = 0;
	alerts = 0;

	async setImage(image) {
		this.image = image;
		this.imageWrites++;
	}

	async showAlert() {
		this.alerts++;
	}
}

test("uses one shared timer, updates only changed values, and clears it when actions disappear", async () => {
	const timers = new FakeTimerHost();
	const errors = [];
	const scheduler = new ClockScheduler({
		now: () => timers.now,
		setTimeout: timers.setTimeout,
		clearTimeout: timers.clearTimeout,
		onError: (_context, error) => errors.push(error),
	});

	try {
		const parts = ["hour", "minute", "second", "date"];
		const actions = parts.map(() => new FakeAction());
		await Promise.all(
			parts.map((part, index) =>
				scheduler.register(`ctx-${part}`, actions[index], part, {
					...getClockStyle(part),
					timeZone: "UTC",
				}),
			),
		);

		assert.equal(timers.timers.size, 1);
		assert.equal(timers.lastDelay, 877);
		assert.deepEqual(
			actions.map((action) => action.image),
			["03", "04", "05", "02\n01"].map((text, index) =>
				renderClockImage(text, { ...getClockStyle(parts[index]), timeZone: "UTC" }),
			),
		);

		timers.now += 1_000;
		await timers.fireNext();
		assert.deepEqual(
			actions.map((action) => action.imageWrites),
			[1, 1, 2, 1],
		);
		assert.equal(timers.timers.size, 1);

		scheduler.unregister("ctx-second");
		assert.equal(timers.lastDelay, 53_877);
		scheduler.unregister("ctx-hour");
		scheduler.unregister("ctx-minute");
		scheduler.unregister("ctx-date");
		assert.equal(timers.timers.size, 0);
		assert.deepEqual(errors, []);
	} finally {
		timers.dispose();
	}
});
