import { AST_NODE_TYPES, type TSESLint, type TSESTree } from '@typescript-eslint/utils';

function formatComputedMemberName(
    property: Readonly<TSESTree.MemberExpression['property']>,
    replacementName: string
): string | null {
    if (property.type === AST_NODE_TYPES.Literal && typeof property.value === 'string') {
        return `'${replacementName}'`;
    }
    if (property.type === AST_NODE_TYPES.TemplateLiteral && property.expressions.length === 0) {
        return `\`${replacementName}\``;
    }
    return null;
}

function formatMemberName(callee: Readonly<TSESTree.MemberExpression>, replacementName: string): string | null {
    if (callee.property.type === AST_NODE_TYPES.Identifier && !callee.computed) {
        return replacementName;
    }
    return formatComputedMemberName(callee.property, replacementName);
}

export function replaceMemberName(
    callee: Readonly<TSESTree.Expression>,
    replacementName: string
): TSESLint.ReportFixFunction | null {
    if (callee.type !== AST_NODE_TYPES.MemberExpression) {
        return null;
    }
    const replacement = formatMemberName(callee, replacementName);
    if (replacement === null) {
        return null;
    }
    return function (fixer) {
        return fixer.replaceText(callee.property, replacement);
    };
}
