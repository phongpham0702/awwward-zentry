import js from '@eslint/js';
import prettierConfig from 'eslint-config-prettier';
import prettier from 'eslint-plugin-prettier';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import simpleImportSort from 'eslint-plugin-simple-import-sort';
import unusedImports from 'eslint-plugin-unused-imports';
import configEslint from 'eslint/config';
import globals from 'globals';
import tsEslint from 'typescript-eslint';

export default configEslint.defineConfig([
    {
        extends: [
            js.configs.recommended,
            ...tsEslint.configs.recommended,
            react.configs.flat.recommended,
            prettierConfig,
        ],
        files: ['**/*.{ts,tsx,js,jsx}'],
        ignores: [
            '**/node_modules/**',
            '**/dist/**',
            '**/build/**',
            '**/coverage/**',
            '**/.next/**',
            '**/.turbo/**',
            '**/.cache/**',
            '**/out/**',
            '**/.vscode/**',
            '**/*.d.ts',
        ],
        languageOptions: {
            ecmaVersion: 2020,
            globals: globals.browser,
            parserOptions: {
                projects: true,
                ecmaFeatures: {
                    jsx: true,
                },
            },
        },
        settings: {
            react: {
                version: 'detect',
            },
        },
        plugins: {
            react,
            prettier,
            'react-hooks': reactHooks,
            'react-refresh': reactRefresh,
            '@typescript-eslint': tsEslint.plugin,
            'simple-import-sort': simpleImportSort,
            'unused-imports': unusedImports,
        },
        rules: {
            ...react.configs.recommended.rules,
            ...reactHooks.configs.recommended.rules,
            'react/react-in-jsx-scope': 'off',
            'unused-imports/no-unused-imports': 'error',
            'simple-import-sort/imports': 'error',
            'simple-import-sort/exports': 'error',
            'react-refresh/only-export-components': [
                'warn',
                { allowConstantExport: true },
            ],
            '@typescript-eslint/no-empty-object-type': 'off',
            '@typescript-eslint/naming-convention': [
                'warn',
                // Allow camelCase, PascalCase, and UPPER_CASE for variables
                {
                    selector: 'variable',
                    format: ['camelCase', 'PascalCase', 'UPPER_CASE'],
                    leadingUnderscore: 'allow',
                },
                // Allow camelCase and PascalCase for functions
                {
                    selector: 'function',
                    format: ['camelCase', 'PascalCase'],
                },
            ],
            '@typescript-eslint/naming-convention': [
                'error',
                // Enforce PascalCase for classes, interfaces, type aliases, and enums
                {
                    selector: 'typeLike',
                    format: ['PascalCase'],
                },
                // Disallow interface names starting with "I"
                {
                    selector: 'interface',
                    format: ['PascalCase'],
                    custom: {
                        regex: '^I[A-Z]',
                        match: true,
                    },
                },
                // Disallow type alias names starting with "T"
                {
                    selector: 'typeAlias',
                    format: ['PascalCase'],
                    custom: {
                        regex: '^T[A-Z]',
                        match: true,
                    },
                },
                // Disallow type parameter names starting with "T"
                {
                    selector: 'typeParameter',
                    format: ['PascalCase'],
                    custom: {
                        regex: '^[A-Z][a-zA-Z]*$',
                        match: true,
                    },
                },
            ],

            'react/prop-types': 'off',
            'no-dupe-keys': 'off',
            '@typescript-eslint/no-unused-vars': [
                'warn',
                { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
            ],
        },
    },
]);
