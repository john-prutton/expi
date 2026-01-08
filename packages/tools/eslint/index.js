const ts = require("@typescript-eslint/eslint-plugin")
const tsParser = require("@typescript-eslint/parser")

module.exports = [
	{
		files: ["**/*.ts"],
		ignores: ["dist/**/*"],
		languageOptions: {
			parser: tsParser,
			globals: {},
		},
		plugins: { "@typescript-eslint": ts },
		rules: {
			"no-unused-vars": "off",
			...ts.configs.recommended.rules,
			"@typescript-eslint/no-unused-vars": [
				"warn",
				{
					argsIgnorePattern: "^_",
					caughtErrorsIgnorePattern: "^_",
					varsIgnorePattern: "^_",
				},
			],
		},
	},
]
