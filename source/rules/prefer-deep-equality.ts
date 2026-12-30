import { AST_NODE_TYPES, type TSESTree } from '@typescript-eslint/utils';
import { replaceMemberName } from '../ast/replace-member-name.ts';
import { createAssertBindingTracker, NOT_ASSERT_MODULE } from '../node-assert/method-tracker.ts';
import { isAssertModuleSpecifier } from '../node-assert/modules.ts';
import { createRule } from './create-rule.ts';

const SHALLOW_TO_DEEP_METHOD_NAME = new Map<string, string>([
    [ 'strictEqual', 'deepStrictEqual' ],
    [ 'equal', 'deepEqual' ]
]);

const TWO_ARGUMENTS = 2;

type EqualityArguments = {
    readonly actualArg: TSESTree.Expression;
    readonly expectedArg: TSESTree.Expression;
};

function isAssertMethodName(name: string): boolean {
    return SHALLOW_TO_DEEP_METHOD_NAME.has(name);
}

function resolveStrictReExport(propertyName: string): null | undefined {
    return propertyName === 'strict' ? null : undefined;
}

function getEqualityArguments(args: readonly TSESTree.CallExpressionArgument[]): EqualityArguments | undefined {
    if (args.length < TWO_ARGUMENTS) {
        return undefined;
    }
    const [ actualArg, expectedArg ] = args;
    if (
        actualArg === undefined || expectedArg === undefined || actualArg.type === AST_NODE_TYPES.SpreadElement ||
        expectedArg.type === AST_NODE_TYPES.SpreadElement
    ) {
        return undefined;
    }
    return { actualArg, expectedArg };
}

function isObjectOrArrayLiteral(node: Readonly<TSESTree.Node>): boolean {
    return node.type === AST_NODE_TYPES.ObjectExpression || node.type === AST_NODE_TYPES.ArrayExpression;
}

function comparesObjectOrArrayLiteral(node: Readonly<TSESTree.CallExpression>): boolean {
    const equality = getEqualityArguments(node.arguments);
    if (equality === undefined) {
        return false;
    }
    return isObjectOrArrayLiteral(equality.actualArg) || isObjectOrArrayLiteral(equality.expectedArg);
}

export const preferDeepEqualityRule = createRule({
    name: 'prefer-deep-equality',
    meta: {
        type: 'problem',
        docs: {
            description: 'Prefer deep equality assertions when comparing object or array literals',
            recommended: false,
            url: 'https://github.com/enormora/eslint-plugin-node-assert/blob/main/docs/rules/prefer-deep-equality.md'
        },
        fixable: 'code',
        schema: [],
        messages: {
            'prefer-deep-equality':
                "Use '{{deepMethodName}}' instead of '{{shallowMethodName}}' when comparing object or array literals"
        }
    },
    defaultOptions: [],
    create(context) {
        const tracker = createAssertBindingTracker<null>({
            isAssertMethod: isAssertMethodName,
            classifyModule(specifier) {
                return isAssertModuleSpecifier(specifier) ? null : NOT_ASSERT_MODULE;
            },
            resolveNamespaceProperty: resolveStrictReExport
        });
        const { sourceCode } = context;

        function reportShallowEquality(
            node: Readonly<TSESTree.CallExpression>,
            shallowMethodName: string,
            deepMethodName: string
        ): void {
            context.report({
                messageId: 'prefer-deep-equality',
                node,
                data: { shallowMethodName, deepMethodName },
                fix: replaceMemberName(node.callee, deepMethodName)
            });
        }

        function handleCall(node: Readonly<TSESTree.CallExpression>): void {
            const resolved = tracker.resolveMethodCall(node.callee, sourceCode.getScope(node));
            if (resolved === undefined) {
                return;
            }
            const deepMethodName = SHALLOW_TO_DEEP_METHOD_NAME.get(resolved.methodName);
            if (deepMethodName === undefined || !comparesObjectOrArrayLiteral(node)) {
                return;
            }
            reportShallowEquality(node, resolved.methodName, deepMethodName);
        }

        return {
            ImportDeclaration: tracker.processImport,
            VariableDeclaration: tracker.processVariableDeclaration,
            CallExpression: handleCall
        };
    }
});
