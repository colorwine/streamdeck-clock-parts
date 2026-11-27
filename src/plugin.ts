import streamDeck, {
	action,
	SingletonAction,
	type WillAppearEvent,
	type WillDisappearEvent,
} from "@elgato/streamdeck";
import { ClockScheduler } from "./clock-scheduler.js";
import type { ClockPart, ClockSettings } from "./clock-format.js";
import { getClockStyle } from "./clock-style.js";

const scheduler = new ClockScheduler({
	onError: (context, error) => streamDeck.logger.error(`Clock update failed for ${context}`, error),
});

abstract class ClockPartAction extends SingletonAction<ClockSettings> {
	protected abstract readonly part: ClockPart;

	override async onWillAppear(ev: WillAppearEvent<ClockSettings>): Promise<void> {
		if (!ev.action.isKey()) {
			return;
		}
		await scheduler.register(ev.action.id, ev.action, this.part, getClockStyle(this.part));
	}

	override onWillDisappear(ev: WillDisappearEvent<ClockSettings>): void {
		scheduler.unregister(ev.action.id);
	}
}

@action({ UUID: "com.junio.clockparts.hour" })
class HourAction extends ClockPartAction {
	protected readonly part = "hour";
}

@action({ UUID: "com.junio.clockparts.minute" })
class MinuteAction extends ClockPartAction {
	protected readonly part = "minute";
}

@action({ UUID: "com.junio.clockparts.second" })
class SecondAction extends ClockPartAction {
	protected readonly part = "second";
}

@action({ UUID: "com.junio.clockparts.date" })
class DateAction extends ClockPartAction {
	protected readonly part = "date";
}

streamDeck.actions.registerAction(new HourAction());
streamDeck.actions.registerAction(new MinuteAction());
streamDeck.actions.registerAction(new SecondAction());
streamDeck.actions.registerAction(new DateAction());

streamDeck.connect();
