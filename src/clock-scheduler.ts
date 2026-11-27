import { formatClockPart, type ClockPart, type ClockSettings } from "./clock-format.js";
import { renderClockImage } from "./clock-image.js";

export interface ClockDisplayAction {
	setImage(image: string): Promise<void>;
	showAlert(): Promise<void>;
}

type TimerHandle = ReturnType<typeof setTimeout>;

type SchedulerDependencies = {
	now: () => number;
	setTimeout: (callback: () => void, delay: number) => TimerHandle;
	clearTimeout: (timer: TimerHandle) => void;
	onError: (context: string, error: unknown) => void;
};

type ActiveClock = {
	context: string;
	action: ClockDisplayAction;
	part: ClockPart;
	settings: ClockSettings;
	lastTitle?: string;
	hasReportedError: boolean;
};

const defaultDependencies: SchedulerDependencies = {
	now: Date.now,
	setTimeout: (callback, delay) => globalThis.setTimeout(callback, delay),
	clearTimeout: (timer) => globalThis.clearTimeout(timer),
	onError: (context, error) => console.error(`Clock update failed for ${context}`, error),
};

export class ClockScheduler {
	private readonly active = new Map<string, ActiveClock>();
	private readonly dependencies: SchedulerDependencies;
	private timer: TimerHandle | undefined;

	constructor(dependencies: Partial<SchedulerDependencies> = {}) {
		this.dependencies = { ...defaultDependencies, ...dependencies };
	}

	async register(
		context: string,
		action: ClockDisplayAction,
		part: ClockPart,
		settings: ClockSettings,
	): Promise<void> {
		const entry: ActiveClock = {
			context,
			action,
			part,
			settings: { ...settings },
			hasReportedError: false,
		};
		this.active.set(context, entry);
		await this.update(entry, new Date(this.dependencies.now()));
		this.schedule();
	}

	unregister(context: string): void {
		this.active.delete(context);
		this.schedule();
	}

	private schedule(): void {
		if (this.timer !== undefined) {
			this.dependencies.clearTimeout(this.timer);
			this.timer = undefined;
		}
		if (this.active.size === 0) {
			return;
		}

		const hasSeconds = [...this.active.values()].some((entry) => entry.part === "second");
		const period = hasSeconds ? 1_000 : 60_000;
		const remainder = this.dependencies.now() % period;
		this.timer = this.dependencies.setTimeout(
			() => void this.tick(),
			period - remainder,
		);
	}

	private async tick(): Promise<void> {
		this.timer = undefined;
		const now = new Date(this.dependencies.now());
		await Promise.all([...this.active.values()].map((entry) => this.update(entry, now)));
		this.schedule();
	}

	private async update(entry: ActiveClock, now: Date): Promise<void> {
		if (this.active.get(entry.context) !== entry) {
			return;
		}

		try {
			const title = formatClockPart(now, entry.part, entry.settings);
			if (title === entry.lastTitle) {
				return;
			}
			await entry.action.setImage(renderClockImage(title, entry.settings));
			entry.lastTitle = title;
			entry.hasReportedError = false;
		} catch (error) {
			if (entry.hasReportedError) {
				return;
			}
			entry.hasReportedError = true;
			this.dependencies.onError(entry.context, error);
			try {
				await entry.action.showAlert();
			} catch (alertError) {
				this.dependencies.onError(entry.context, alertError);
			}
		}
	}
}
