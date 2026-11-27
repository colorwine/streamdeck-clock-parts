export type ClockPart = "hour" | "minute" | "second" | "date";

export type ClockSettings = {
	timeZone?: string;
	fontFamily?: string;
	fontSize?: number;
	textColor?: string;
	textOpacity?: number;
};

function getPart(parts: Intl.DateTimeFormatPart[], type: Intl.DateTimeFormatPartTypes): string {
	const value = parts.find((part) => part.type === type)?.value;
	if (!value) {
		throw new Error(`The formatter did not return the "${type}" part.`);
	}
	return value;
}

function timeZoneOption(timeZone: string | undefined): { timeZone?: string } {
	const normalizedTimeZone = timeZone?.trim();
	return normalizedTimeZone ? { timeZone: normalizedTimeZone } : {};
}

export function formatClockPart(date: Date, part: ClockPart, settings: ClockSettings): string {
	if (part === "date") {
		const dateParts = new Intl.DateTimeFormat("en-GB", {
			...timeZoneOption(settings.timeZone),
			day: "2-digit",
			month: "2-digit",
		}).formatToParts(date);
		return `${getPart(dateParts, "day")}\n${getPart(dateParts, "month")}`;
	}

	const formatterOptions = timeZoneOption(settings.timeZone);
	const timeParts = new Intl.DateTimeFormat("en-US", {
		...formatterOptions,
		hour: "2-digit",
		minute: "2-digit",
		second: "2-digit",
		hourCycle: "h23",
	}).formatToParts(date);

	return getPart(timeParts, part);
}
