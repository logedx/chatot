import eslint from '@eslint/js'
import stylistic from '@stylistic/eslint-plugin'

import eslint_config from 'eslint/config'
import typescript_eslint from 'typescript-eslint'


import type_spacing from '#plugin/eslint/type-spacing'




export default eslint_config.defineConfig(
	eslint.configs.recommended,
	stylistic.configs.recommended,

	typescript_eslint.configs.strictTypeChecked,
	typescript_eslint.configs.stylisticTypeChecked,


	{
		ignores: ['eslint.config.js'],

	},

	{
		files: ['**/*.ts'],

		languageOptions: {
			parserOptions: {
				projectService: true,

				sourceType: 'module',
				ecmaVersion: 'latest',

			},

		},

		plugins: {
			'@stylistic': stylistic,
			'type_spacing': type_spacing,

		},

		rules: {
			// 已废弃的 array-bracket-*、object-curly-* 统一由 list-style 接管：
			// 单行列表只校验括号内空格，多行列表要求逐项换行；import/export 的花括号保持单行，
			// 与旧的 ImportDeclaration/ExportDeclaration: never 一致。
			// 圆括号仍由 space-in-parens 负责（保留相邻括号间加空格的风格），尖括号保持原样，
			// 因此 `()` 与 `<>` 在 list-style 中关闭。
			"@stylistic/list-style": [
				"error",
				{
					"singleLine": {
						"spacing": "never"
					},
					"multiLine": {
						"minItems": 0
					},
					"overrides": {
						"()": "off",
						"<>": "off",
						"{}": {
							"singleLine": {
								"spacing": "always"
							}
						},
						"ExportNamedDeclaration": {
							"multiLine": {
								"minItems": 2147483647
							}
						},
						"ImportDeclaration": {
							"multiLine": {
								"minItems": 2147483647
							}
						}
					}
				}
			],
			"@stylistic/arrow-parens": [
				"warn",
				"as-needed"
			],
			"@stylistic/arrow-spacing": "error",
			"@stylistic/block-spacing": "error",
			"@stylistic/brace-style": [
				"error",
				"allman",
				{
					"allowSingleLine": false
				}
			],
			"@stylistic/comma-dangle": [
				"error",
				"always-multiline"
			],
			"@stylistic/comma-spacing": "error",
			"@stylistic/computed-property-spacing": "warn",
			"@stylistic/dot-location": [
				"error",
				"property"
			],
			"@stylistic/function-call-spacing": [
				"error",
				"never"
			],
			"@stylistic/generator-star-spacing": [
				"error",
				"both"
			],
			"@stylistic/implicit-arrow-linebreak": "error",
			"@stylistic/indent": [
				"error",
				"tab",
				{
					"ArrayExpression": "first",
					"CallExpression": {
						"arguments": "first"
					},
					"FunctionDeclaration": {
						"parameters": "first",
						"returnType": 0
					},
					"FunctionExpression": {
						"parameters": "first",
						"returnType": 0
					},
					"ignoredNodes": [
						"CallExpression > TSTypeParameterInstantiation",
						"TSTypePredicate > *"
					],
					"ImportDeclaration": "first",
					"ObjectExpression": "first",
					"offsetTernaryExpressions": true,
					"SwitchCase": 1,
					"VariableDeclarator": "first"
				}
			],
			"@stylistic/indent-binary-ops": "off",
			"@stylistic/key-spacing": [
				"error",
				{
					"align": "colon",
					"beforeColon": false,
					"afterColon": true,
					"mode": "minimum"
				}
			],
			"@stylistic/keyword-spacing": "error",
			"@stylistic/line-comment-position": "error",
			"@stylistic/linebreak-style": [
				"error",
				"unix"
			],
			"@stylistic/lines-around-comment": [
				"warn",
				{
					"allowArrayStart": true,
					"allowBlockStart": true,
					"allowClassStart": true,
					"allowObjectStart": true,
					"beforeBlockComment": false,
					"beforeLineComment": true
				}
			],
			"@stylistic/lines-between-class-members": "error",
			"@stylistic/max-statements-per-line": "error",
			"@stylistic/multiline-ternary": [
				"error",
				"always-multiline"
			],
			"@stylistic/new-parens": "error",
			"@stylistic/newline-per-chained-call": "error",
			"@stylistic/no-floating-decimal": "error",
			"@stylistic/no-mixed-operators": "error",
			"@stylistic/no-mixed-spaces-and-tabs": [
				"warn",
				"smart-tabs"
			],
			"@stylistic/no-multi-spaces": [
				"warn",
				{
					"exceptions": {
						"Property": true,
						"TSPropertySignature": true
					}
				}
			],
			"@stylistic/no-multiple-empty-lines": "off",
			"@stylistic/no-tabs": "off",
			"@stylistic/no-trailing-spaces": [
				"warn",
				{
					"ignoreComments": true
				}
			],
			"@stylistic/no-whitespace-before-property": "error",
			"@stylistic/operator-linebreak": [
				"error",
				"before"
			],
			"@stylistic/padded-blocks": [
				"error",
				"end"
			],
			"@stylistic/padding-line-between-statements": [
				"error",
				{
					"blankLine": "always",
					"next": "*",
					"prev": [
						"var",
						"let",
						"const",
						"function",
						"import",
						"iife",
						"block",
						"block-like"
					]
				},
				{
					"blankLine": "always",
					"next": [
						"if",
						"try",
						"throw",
						"switch",
						"break",
						"for",
						"do",
						"while",
						"continue",
						"with",
						"export",
						"return",
						"function",
						"iife"
					],
					"prev": "*"
				},
				{
					"blankLine": "any",
					"next": "import",
					"prev": "import"
				},
				{
					"blankLine": "any",
					"next": [
						"var",
						"let",
						"const"
					],
					"prev": [
						"var",
						"let",
						"const"
					]
				}
			],
			"@stylistic/quote-props": [
				"error",
				"consistent"
			],
			"@stylistic/quotes": [
				"error",
				"single",
				{
					"allowTemplateLiterals": "always"
				}
			],
			"@stylistic/rest-spread-spacing": "error",
			"@stylistic/semi": [
				"error",
				"never"
			],
			"@stylistic/semi-spacing": "warn",
			"@stylistic/space-before-blocks": "warn",
			// 声明与方法统一写成 `name <T> (...)`：泛型与参数括号之间必须留空格；
			// 调用处保持 `name<T>(...)`，由下方 function-call-spacing 的 never 约束。
			"@stylistic/space-before-function-paren": [
				"error",
				"always"
			],
			"@stylistic/space-in-parens": [
				"warn",
				"never",
				{
					"exceptions": [
						"()"
					]
				}
			],
			"@stylistic/space-infix-ops": "warn",
			"@stylistic/spaced-comment": "warn",
			"@stylistic/switch-colon-spacing": "warn",
			"@stylistic/template-curly-spacing": "warn",
			"@stylistic/template-tag-spacing": [
				"warn",
				"always"
			],
			"@stylistic/type-annotation-spacing": "off",
			// 该规则会同时约束 `<T>` 内部空格与调用处 `name<T>` 的空格，与现有 `Array<Record<...> >`、
			// `name<T>(...)` 写法冲突（约 84 处），泛型后的空格改由 space-before-function-paren 负责。
			"@stylistic/type-generic-spacing": "off",
			"@stylistic/wrap-iife": [
				"error",
				"inside"
			],
			"@stylistic/wrap-regex": "error",
			"@stylistic/yield-star-spacing": [
				"error",
				"both"
			],
			"@typescript-eslint/array-type": [
				"warn",
				{
					"default": "array-simple"
				}
			],
			"@typescript-eslint/await-thenable": "off",
			"@typescript-eslint/consistent-generic-constructors": "error",
			"@typescript-eslint/consistent-indexed-object-style": "error",
			"@typescript-eslint/consistent-type-assertions": [
				"error",
				{
					"assertionStyle": "as",
					"objectLiteralTypeAssertions": "allow"
				}
			],
			"@typescript-eslint/consistent-type-definitions": [
				"error",
				"type"
			],
			"@typescript-eslint/consistent-type-exports": "error",
			"@typescript-eslint/dot-notation": "warn",
			"@typescript-eslint/explicit-function-return-type": [
				"error",
				{
					"allowExpressions": true
				}
			],
			"@typescript-eslint/explicit-module-boundary-types": "error",
			"@typescript-eslint/method-signature-style": [
				"warn",
				"method"
			],
			"@typescript-eslint/naming-convention": [
				"error",
				{
					"format": [
						"snake_case"
					],
					"leadingUnderscore": "allow",
					"selector": "default",
					"trailingUnderscore": "allow"
				},
				{
					"format": [
						"snake_case",
						"UPPER_CASE"
					],
					"leadingUnderscore": "allowSingleOrDouble",
					"selector": "variable",
					"trailingUnderscore": "allow"
				},
				{
					"format": [
						"PascalCase"
					],
					"selector": "typeLike"
				}
			],
			"@typescript-eslint/no-confusing-non-null-assertion": "error",
			"@typescript-eslint/no-duplicate-type-constituents": "warn",
			"@typescript-eslint/no-dynamic-delete": "off",
			"@typescript-eslint/no-explicit-any": [
				"error",
				{
					"fixToUnknown": true,
					"ignoreRestArgs": true
				}
			],
			"@typescript-eslint/no-extraneous-class": "off",
			"@typescript-eslint/no-import-type-side-effects": "error",
			"@typescript-eslint/no-inferrable-types": "error",
			"@typescript-eslint/no-misused-promises": "off",
			"@typescript-eslint/no-namespace": "off",
			"@typescript-eslint/no-non-null-assertion": "off",
			"@typescript-eslint/no-require-imports": "error",
			"@typescript-eslint/no-shadow": "error",
			"@typescript-eslint/no-unnecessary-boolean-literal-compare": "off",
			"@typescript-eslint/no-unnecessary-condition": "off",
			"@typescript-eslint/no-unnecessary-type-parameters": "off",
			// Mongoose Schema、数字枚举等既有写法会被该规则误判，保持现有代码风格。
			"@typescript-eslint/no-unsafe-class-instance-assignment": "off",
			"@typescript-eslint/no-unsafe-enum-assignment": "off",
			"@typescript-eslint/no-unused-vars": [
				"warn",
				{
					"args": "none",
					"caughtErrors": "none",
					"varsIgnorePattern": "^_",
					"ignoreRestSiblings": true
				}
			],
			"@typescript-eslint/no-useless-constructor": "off",
			"@typescript-eslint/prefer-function-type": "error",
			"@typescript-eslint/prefer-optional-chain": "error",
			"@typescript-eslint/prefer-reduce-type-parameter": "off",
			"@typescript-eslint/require-await": "warn",
			"@typescript-eslint/restrict-template-expressions": [
				"warn",
				{
					"allowBoolean": true,
					"allowNullish": true,
					"allowNumber": true,
					"allowRegExp": true
				}
			],
			"@typescript-eslint/strict-boolean-expressions": "error",
			"@typescript-eslint/triple-slash-reference": "error",
			"array-callback-return": "error",
			"complexity": "error",
			"consistent-return": "error",
			"consistent-this": [
				"error",
				"self"
			],
			"curly": "error",
			"eqeqeq": "error",
			"id-denylist": [
				"error",
				"error",
				"list"
			],
			"id-match": [
				"error",
				"^(\\w|\\$)+([A-Z]+[a-z]*)*_*$",
				{
					"ignoreDestructuring": true,
					"onlyDeclarations": false,
					"properties": true
				}
			],
			"init-declarations": "error",
			"max-depth": "error",
			"max-nested-callbacks": [
				"error",
				{
					"max": 3
				}
			],
			"max-params": [
				"error",
				{
					"max": 4
				}
			],
			"new-cap": [
				"error",
				{
					"capIsNew": false,
					"properties": false
				}
			],
			// 声明处强制 `name <T> (...)`，调用处保持 `name<T>(...)`。
			"type_spacing/type-parameter-spacing": "error",
			"no-array-constructor": "error",
			"no-caller": "error",
			"no-continue": "off",
			"no-div-regex": "error",
			"no-duplicate-imports": [
				"error",
				{ 
					"allowSeparateTypeImports": true
				},
			],
			"no-eq-null": "error",
			"no-eval": "error",
			"no-ex-assign": "off",
			"no-extend-native": "error",
			"no-implicit-coercion": "error",
			"no-implicit-globals": "error",
			"no-implied-eval": "error",
			"no-inline-comments": "error",
			"no-labels": "error",
			"no-lone-blocks": "error",
			"no-lonely-if": "error",
			"no-multi-assign": "error",
			"no-negated-condition": "error",
			"no-nested-ternary": "error",
			"no-new-func": "error",
			"no-new-wrappers": "error",
			"no-object-constructor": "error",
			"no-octal-escape": "error",
			"no-plusplus": [
				"error",
				{
					"allowForLoopAfterthoughts": true
				}
			],
			"no-proto": "error",
			"no-return-assign": "error",
			"no-script-url": "error",
			"no-self-compare": "error",
			"no-shadow": "off",
			"no-throw-literal": "error",
			"no-unexpected-multiline": "off",
			"no-unmodified-loop-condition": "error",
			"no-unneeded-ternary": "error",
			"no-unused-expressions": [
				"error",
				{
					"allowShortCircuit": true,
					"allowTaggedTemplates": true,
					"allowTernary": true
				}
			],
			"no-unused-private-class-members": "off",
			"no-unused-vars": "off",
			"no-use-before-define": [
				"error",
				{
					"classes": false,
					"functions": false
				}
			],
			"no-useless-call": "error",
			"no-useless-computed-key": "error",
			"no-useless-concat": "error",
			"no-useless-constructor": "off",
			"no-useless-rename": "error",
			"no-useless-return": "error",
			"no-var": "error",
			"no-void": "error",
			"object-shorthand": "error",
			"one-var": [
				"error",
				"never"
			],
			"operator-assignment": [
				"error",
				"never"
			],
			"prefer-const": "off",
			"prefer-object-spread": "warn",
			"prefer-promise-reject-errors": "error",
			"prefer-rest-params": "error",
			"prefer-template": "error",
			"unicode-bom": "error",
			"yoda": [
				"warn",
				"never",
				{
					"onlyEquality": true
				}
			]
		}

	},

)