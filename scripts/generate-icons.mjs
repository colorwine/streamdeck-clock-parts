import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const pluginDirectory = path.join(root, "com.junio.clockparts.sdPlugin");
const icons = [
	["hour", "actions", 20],
	["minute", "actions", 20],
	["second", "actions", 20],
	["date", "actions", 20],
	["key", "actions", 72],
	["category", "plugin", 28],
	["plugin", "plugin", 256, "icon"],
];

for (const [sourceName, group, size, outputName = sourceName] of icons) {
	const destination = path.join(pluginDirectory, "imgs", group, `${outputName}.png`);
	await mkdir(path.dirname(destination), { recursive: true });
	const source = path.join(root, "assets", "icons", `${sourceName}.svg`);
	await sharp(source)
		.resize(size, size)
		.png()
		.toFile(destination);
	await sharp(source)
		.resize(size * 2, size * 2)
		.png()
		.toFile(path.join(path.dirname(destination), `${outputName}@2x.png`));
}
