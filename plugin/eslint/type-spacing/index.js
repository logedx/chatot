// 函数与方法声明里 `<T>` 定义处的前后空格约定，由 `space-before-function-paren` 与类型字面量签名共同覆盖，
// 内置规则无法只对声明处生效，故单独实现。
const named_declaration_types = new Set([
	'FunctionDeclaration',
	'TSDeclareFunction',
	'FunctionExpression',
	'TSEmptyBodyFunctionExpression',
	'TSMethodSignature'
])

const named_tokens = new Set([
	'Identifier',
	'PrivateIdentifier',
	'String',
	'NumericLiteral'
])

const type_parameter_spacing = {
	meta: {
		type: 'layout',
		fixable: 'whitespace',
		schema: [],
		docs: {
			description: 'Enforce spacing around type parameters of function and method declarations'
		},
		messages: {
			missing_before: 'Expected a space between the name and its type parameters.',
			missing_after: 'Expected a space between the type parameters and the parameter list.'
		}
	},
	create (context)
	{
		let source = context.sourceCode

		function is_spaced (left, right)
		{
			return /^\s/u.test(source.text.slice(left.range[1], right.range[0]))
		}

		return {
			TSTypeParameterDeclaration (node)
			{
				if (named_declaration_types.has(node.parent.type) === false) return

				let name = source.getTokenBefore(node)

				if (name && named_tokens.has(name.type) && is_spaced(name, node) === false)
				{
					context.report(
						{
							node,
							messageId: 'missing_before',
							fix: (fixer) => fixer.insertTextBefore(node, ' ')
						},
					)
				}

				// 函数与类方法的 `>` 后空格已由 space-before-function-paren 负责，
				// 这里只补类型字面量中方法签名的缺口。
				if (node.parent.type !== 'TSMethodSignature') return

				let list = source.getTokenAfter(node)

				if (list && is_spaced(node, list) === false)
				{
					context.report(
						{
							node,
							messageId: 'missing_after',
							fix: (fixer) => fixer.insertTextAfter(node, ' ')
						},
					)
				}
			}
		}
	}
}

export default {
	rules: {
		'type-parameter-spacing': type_parameter_spacing
	}
}
