import { AST_NODE_TYPES, type TSESTree } from '@typescript-eslint/utils';
import { createAssertBindingTracker, NOT_ASSERT_MODULE } from '../node-assert/method-tracker.ts';
import { isAssertModuleSpecifier } from '../node-assert/modules.ts';
import { createRule } from './create-rule.ts';

const ELIGIBLE_METHODS: ReadonlySet<string> = new Set([ 'strictEqual', 'deepStrictEqual' ]);

const ARGS_WITHOUT_MESSAGE = 2;

type RunCandidate = {
    readonly rootName: string;
    readonly call: Readonly<TSESTree.CallExpression>;
};

function isAssertMethodName(name: string): boolean {
    return ELIGIBLE_METHODS.has(name);
}

function resolveStrictReExport(propertyName: string): null | undefined {
    return propertyName === 'strict' ? null : undefined;
}

function getMemberRoot(expression: Readonly<TSESTree.Expression>): Readonly<TSESTree.Identifier> | undefined {
    if (expression.type !== AST_NODE_TYPES.MemberExpression || expression.computed) {
        return undefined;
    }
    const { object } = expression;
    if (object.type === AST_NODE_TYPES.Identifier) {
        return object;
    }
    if (object.type === AST_NODE_TYPES.MemberExpression) {
        return getMemberRoot(object);
    }
    return undefined;
}

function getEligibleCallExpression(node: Readonly<TSESTree.Node>): Readonly<TSESTree.CallExpression> | undefined {
    if (
        node.type !== AST_NODE_TYPES.ExpressionStatement || node.expression.type !== AST_NODE_TYPES.CallExpression
    ) {
        return undefined;
    }
    return node.expression;
}

function isPlainMemberExpression(
    argument: Readonly<TSESTree.CallExpressionArgument>
): argument is Readonly<TSESTree.MemberExpression> {
    return argument.type === AST_NODE_TYPES.MemberExpression && !argument.computed;
}

function getActualMemberExpression(
    call: Readonly<TSESTree.CallExpression>
): Readonly<TSESTree.MemberExpression> | undefined {
    if (call.arguments.length !== ARGS_WITHOUT_MESSAGE) {
        return undefined;
    }
    const [ actual, expected ] = call.arguments;
    if (actual === undefined || expected === undefined || expected.type === AST_NODE_TYPES.SpreadElement) {
        return undefined;
    }
    return isPlainMemberExpression(actual) ? actual : undefined;
}

function findRepeatedAssertions(candidates: readonly (RunCandidate | undefined)[]): readonly RunCandidate[] {
    return candidates.flatMap(function findRunStart(candidate, index) {
        const startsRun = candidate !== undefined && candidate.rootName !== candidates[index - 1]?.rootName;
        return startsRun && candidate.rootName === candidates[index + 1]?.rootName ? [ candidate ] : [];
    });
}

export const preferPartialDeepStrictEqualRule = createRule({
    name: 'prefer-partial-deep-strict-equal',
    meta: {
        type: 'suggestion',
        docs: {
            description: 'Prefer a single `partialDeepStrictEqual` over multiple consecutive equality assertions ' +
                'on properties of the same object',
            recommended: false,
            url: 'https://github.com/enormora/eslint-plugin-node-assert/blob/main/docs/rules/prefer-partial-deep-strict-equal.md'
        },
        schema: [],
        messages: {
            'prefer-partial-deep-strict-equal':
                "Multiple consecutive equality assertions on properties of '{{rootName}}' can be combined " +
                "into a single 'partialDeepStrictEqual' call"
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

        function resolveCandidate(call: Readonly<TSESTree.CallExpression>, rootName: string): RunCandidate | undefined {
            const resolved = tracker.resolveMethodCall(call.callee, sourceCode.getScope(call));
            if (resolved === undefined || !ELIGIBLE_METHODS.has(resolved.methodName)) {
                return undefined;
            }
            return { rootName, call };
        }

        function classifyNode(node: Readonly<TSESTree.Node>): RunCandidate | undefined {
            const call = getEligibleCallExpression(node);
            if (call === undefined) {
                return undefined;
            }
            const actual = getActualMemberExpression(call);
            const root = actual === undefined ? undefined : getMemberRoot(actual);
            if (root === undefined) {
                return undefined;
            }
            return resolveCandidate(call, root.name);
        }

        function visitNodeList(nodes: readonly Readonly<TSESTree.Node>[]): void {
            const candidates = nodes.map(classifyNode);
            for (const candidate of findRepeatedAssertions(candidates)) {
                context.report({
                    messageId: 'prefer-partial-deep-strict-equal',
                    node: candidate.call,
                    data: { rootName: candidate.rootName }
                });
            }
        }

        return {
            ImportDeclaration: tracker.processImport,
            VariableDeclaration: tracker.processVariableDeclaration,
            'Program:exit'(node) {
                visitNodeList(node.body);
            },
            'BlockStatement:exit'(node) {
                visitNodeList(node.body);
            },
            'SwitchCase:exit'(node) {
                visitNodeList(node.consequent);
            },
            'StaticBlock:exit'(node) {
                visitNodeList(node.body);
            }
        };
    }
});
