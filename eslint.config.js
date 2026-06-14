import js from '@eslint/js'
import globals from 'globals'
import react from 'eslint-plugin-react'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'

export default [
    {
        ignores: ['dist', 'node_modules', 'docs', 'npm/templates'],
    },
    js.configs.recommended,
    {
        files: ['**/*.{js,jsx}'],
        languageOptions: {
            ecmaVersion: 2022,
            sourceType: 'module',
            globals: {
                ...globals.browser,
                ...globals.node,
            },
            parserOptions: {
                ecmaFeatures: { jsx: true },
            },
        },
        settings: {
            react: { version: 'detect' },
        },
        plugins: {
            react,
            'react-hooks': reactHooks,
            'react-refresh': reactRefresh,
        },
        rules: {
            ...react.configs.recommended.rules,
            ...react.configs['jsx-runtime'].rules,
            ...reactHooks.configs.recommended.rules,
            'react/prop-types': 'off',
            'react-refresh/only-export-components': [
                'warn',
                { allowConstantExport: true },
            ],
            'no-unused-vars': ['warn', { varsIgnorePattern: '^[A-Z_]' }],
            // Inherited upstream-template debt: tracked as warnings, not errors.
            // The template names non-hook factory functions with a `use` prefix
            // (useUtils/useConstants/useNpmLogger), which trips rules-of-hooks.
            // Genuine errors (no-undef, no-const-assign, no-dupe-keys, ...) from
            // js.configs.recommended still fail the build and gate new code.
            'react-hooks/rules-of-hooks': 'warn',
            'no-case-declarations': 'warn',
            'no-empty': 'warn',
            'react/no-children-prop': 'warn',
        },
    },
    {
        // Test files use Vitest globals (describe/it/expect/vi) injected via vite.config.js
        files: ['**/*.{test,spec}.{js,jsx}', 'src/test/**'],
        languageOptions: {
            globals: {
                ...globals.node,
                describe: 'readonly',
                it: 'readonly',
                expect: 'readonly',
                vi: 'readonly',
                beforeEach: 'readonly',
                afterEach: 'readonly',
                beforeAll: 'readonly',
                afterAll: 'readonly',
            },
        },
    },
]
