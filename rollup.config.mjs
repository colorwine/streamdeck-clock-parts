import commonjs from "@rollup/plugin-commonjs";
import nodeResolve from "@rollup/plugin-node-resolve";
import terser from "@rollup/plugin-terser";
import typescript from "@rollup/plugin-typescript";

const isWatching = Boolean(process.env.ROLLUP_WATCH);

export default [
	{
		input: "src/plugin.ts",
		output: {
			file: "com.junio.clockparts.sdPlugin/bin/plugin.js",
			format: "es",
			sourcemap: isWatching,
		},
		plugins: [
			typescript(),
			nodeResolve({
				browser: false,
				exportConditions: ["node"],
				preferBuiltins: true,
			}),
			commonjs(),
			!isWatching && terser(),
			{
				name: "emit-module-package-file",
				generateBundle() {
					this.emitFile({
						fileName: "package.json",
						source: JSON.stringify({ type: "module" }),
						type: "asset",
					});
				},
			},
		],
	},
];
