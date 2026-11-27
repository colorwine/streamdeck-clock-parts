import type { ClockPart, ClockSettings } from "./clock-format.js";

const clockStyles: Record<ClockPart, ClockSettings> = {
	hour: {
		fontFamily: "Impact",
		fontSize: 52,
		textColor: "#FFFFFF",
		textOpacity: 1,
	},
	minute: {
		fontFamily: "Impact",
		fontSize: 52,
		textColor: "#FFFFFF",
		textOpacity: 0.75,
	},
	second: {
		fontFamily: "Impact",
		fontSize: 52,
		textColor: "#FFFFFF",
		textOpacity: 0.5,
	},
	date: {
		fontFamily: "system-ui, sans-serif",
		fontSize: 22,
		textColor: "#FFFFFF",
		textOpacity: 1,
	},
};

export function getClockStyle(part: ClockPart): ClockSettings {
	return { ...clockStyles[part] };
}
