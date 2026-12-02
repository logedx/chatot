# plugin/eslint/type-spacing

校验函数与方法声明处类型参数空格约定的 ESLint 插件模块，单文件实现，通过根 `package.json` 的 `imports` 映射以 `#plugin/eslint/type-spacing` 引入，在 `eslint.config.js` 中以 `type_spacing` 插件名注册。

```js
import type_spacing from '#plugin/eslint/type-spacing'

export default [{
	plugins: {
		type_spacing
	},
	rules: {
		'type_spacing/type-parameter-spacing': 'error'
	}
}]
```

## type-parameter-spacing

强制函数/方法声明中类型参数前后空格，即 `capture <T> (value)` 而非 `capture<T>(value)`：

- `name <T>`：`FunctionDeclaration`、`TSDeclareFunction`、`FunctionExpression`、`TSEmptyBodyFunctionExpression`、`TSMethodSignature`
- `<T> (`：仅 `TSMethodSignature`；函数与类方法的 `>` 后空格由 `@stylistic/space-before-function-paren` 负责

类型别名、类声明、函数类型、泛型箭头函数不在约束范围内。可自动修复。
