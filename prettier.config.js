module.exports = {
	semi: false,
	singleQuote: false,
	trailingComma: "all",
	tabWitdh: 2,
	useTabs: true,

	plugins: ["@ianvs/prettier-plugin-sort-imports"],

	importOrder: [
		"^effect($|/.*)$",
		"^@effect($|/.*)$",
		"",
		"^next($|/.*)$",
		"^react($|/.*)$",
		"",
		"<BUILTIN_MODULES>",
		"",
		"<THIRD_PARTY_MODULES>",
		"",
		"^@repo/domain/.*$",
		"^@repo/.*$",
		"^@repo-tools/.*$",
		"",
		"^@/.*$",
		"",
		"^[.]",
		"",
		".css$",
	],

	overrides: [
		{
			files: ["**/*.test.ts"],
			options: {
				plugins: [],
				importOrder: [],
			},
		},
	],
}
