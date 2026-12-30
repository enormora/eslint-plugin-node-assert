import { AST_NODE_TYPES, type TSESTree } from '@typescript-eslint/utils';
import { createRule } from './create-rule.ts';

type ConsistentImportStyle = 'base' | 'strict-export' | 'strict-module';
type ConsistentImportOptions = readonly [
    {
        readonly style?: ConsistentImportStyle;
    }
];

const BASE_MODULE_SPECIFIERS: ReadonlySet<string> = new Set([ 'node:assert', 'assert' ]);
const STRICT_MODULE_SPECIFIERS: ReadonlySet<string> = new Set([ 'node:assert/strict', 'assert/strict' ]);

function includesStrictNamedImport(specifiers: readonly TSESTree.ImportClause[]): boolean {
    return specifiers.some(function (specifier) {
        if (specifier.type !== AST_NODE_TYPES.ImportSpecifier) {
            return false;
        }
        return specifier.imported.type === AST_NODE_TYPES.Identifier && specifier.imported.name === 'strict';
    });
}

function getAssertModuleStyle(moduleSpecifier: unknown): 'base' | 'strict-module' | null {
    if (typeof moduleSpecifier !== 'string') {
        return null;
    }
    if (BASE_MODULE_SPECIFIERS.has(moduleSpecifier)) {
        return 'base';
    }
    return STRICT_MODULE_SPECIFIERS.has(moduleSpecifier) ? 'strict-module' : null;
}

function matchesImportStyle(node: Readonly<TSESTree.ImportDeclaration>, style: ConsistentImportStyle): boolean {
    const moduleStyle = getAssertModuleStyle(node.source.value);
    if (moduleStyle === null) {
        return true;
    }
    const expectedModuleStyle = style === 'strict-export' ? 'base' : style;
    return moduleStyle === expectedModuleStyle &&
        (moduleStyle === 'strict-module' || includesStrictNamedImport(node.specifiers) === (style === 'strict-export'));
}

export const consistentImportRule = createRule<ConsistentImportOptions, 'consistent-import'>({
    name: 'consistent-import',
    meta: {
        type: 'suggestion',
        docs: {
            description: 'Enforce a consistent Node.js assert import style',
            recommended: false,
            url: 'https://github.com/enormora/eslint-plugin-node-assert/blob/main/docs/rules/consistent-import.md'
        },
        schema: [
            {
                type: 'object',
                properties: {
                    style: {
                        type: 'string',
                        enum: [ 'base', 'strict-module', 'strict-export' ],
                        description: 'Which assert import style to enforce'
                    }
                },
                additionalProperties: false
            }
        ],
        defaultOptions: [ { style: 'strict-module' } ],
        messages: {
            'consistent-import': 'Use the configured assert import style'
        }
    },
    create(context, options) {
        const configuredStyle = options[0].style ?? 'strict-module';

        return {
            ImportDeclaration(node) {
                if (!matchesImportStyle(node, configuredStyle)) {
                    context.report({ messageId: 'consistent-import', node });
                }
            }
        };
    }
});
