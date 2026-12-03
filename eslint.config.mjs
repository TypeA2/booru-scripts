import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import globals from 'globals';
import ts from 'typescript-eslint';

/** @type {import('eslint').Linter.Config[]} */
export default [
	js.configs.recommended,
	...ts.configs.recommended,
	prettier,
	{
		languageOptions: {
			globals: {
				...globals.browser,
				...globals.node,
			},
		},
	},
	{
		ignores: [ "**/*.js" ],
	},
	{
		rules: {
			"no-fallthrough": "off",
			"no-empty": "off",
			"semi": "error",
			"no-self-assign": [ "error", { props: false } ],
			"@typescript-eslint/no-unused-vars": "off",
			"@typescript-eslint/no-this-alias": "off",
		}
	}
];
