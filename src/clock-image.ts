import type { ClockSettings } from "./clock-format.js";

const DEFAULT_FONT_SIZE = 22;
const MIN_FONT_SIZE = 8;
const MAX_FONT_SIZE = 52;
const DEFAULT_FONT_FAMILY = "system-ui, sans-serif";
const MAX_TEXT_WIDTH = 136;

function escapeXml(value: string): string {
	return value.replace(/[&<>"']/g, (character) => {
		switch (character) {
			case "&":
				return "&amp;";
			case "<":
				return "&lt;";
			case ">":
				return "&gt;";
			case '"':
				return "&quot;";
			case "'":
				return "&apos;";
			default:
				return character;
		}
	});
}

function normalizedFontSize(fontSize: number | undefined): number {
	return typeof fontSize === "number" &&
		Number.isInteger(fontSize) &&
		fontSize >= MIN_FONT_SIZE &&
		fontSize <= MAX_FONT_SIZE
		? fontSize
		: DEFAULT_FONT_SIZE;
}

export function renderClockImage(text: string, settings: ClockSettings): string {
	const fontSize = normalizedFontSize(settings.fontSize) * 2;
	const fontFamily = settings.fontFamily?.trim() || DEFAULT_FONT_FAMILY;
	const textColor =
		typeof settings.textColor === "string" && /^#[0-9a-f]{6}$/i.test(settings.textColor)
			? settings.textColor
			: "#FFFFFF";
	const textOpacity =
		typeof settings.textOpacity === "number" && settings.textOpacity >= 0 && settings.textOpacity <= 1
			? settings.textOpacity
			: 1;
	const lines = text.split("\n");
	const lineHeight = fontSize * 1.15;
	const baselineOffset = fontSize * 0.32;
	const firstLineY = Math.round((72 - ((lines.length - 1) * lineHeight) / 2 + baselineOffset) * 100) / 100;
	const divider =
		lines.length === 2
			? `<line x1="48" y1="72" x2="96" y2="72" stroke="${textColor}" stroke-width="2" />`
			: "";
	const renderedLines = lines
		.map((line, index) => {
			const y = Math.round((firstLineY + index * lineHeight) * 100) / 100;
			const textLength =
				line.length * fontSize * 0.56 > MAX_TEXT_WIDTH
					? ` textLength="${MAX_TEXT_WIDTH}" lengthAdjust="spacingAndGlyphs"`
					: "";
			return `<text x="72" y="${y}" text-anchor="middle" style="text-anchor:middle" font-family="${escapeXml(fontFamily)}" font-size="${fontSize}" font-weight="400"${textLength}>${escapeXml(line)}</text>`;
		})
		.join("");

	const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="144" height="144" viewBox="0 0 144 144"><g fill="${textColor}" opacity="${textOpacity}">${divider}${renderedLines}</g></svg>`;
	return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
