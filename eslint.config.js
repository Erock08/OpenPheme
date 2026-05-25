// ESLint Flat-Config (v9+). Pragmatisch: keine type-aware rules, kein TS,
// nur React-Basics + Hooks + No-Unused-Vars.
import js from '@eslint/js'
import globals from 'globals'
import react from 'eslint-plugin-react'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'

export default [
  { ignores: ['dist', 'node_modules', '.vite'] },
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 'latest',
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
      react: { version: '18.3' },
    },
    plugins: {
      react,
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      ...js.configs.recommended.rules,
      ...react.configs.recommended.rules,
      ...react.configs['jsx-runtime'].rules,
      ...reactHooks.configs.recommended.rules,
      // Fast-Refresh-Hinweis ist rein DX. Wir erlauben Hooks und Konstanten
      // explizit, weil Provider-Dateien sonst künstlich gesplittet werden müssten.
      'react-refresh/only-export-components': [
        'warn',
        {
          allowConstantExport: true,
          allowExportNames: ['useLang', 'useT', 'resolveDomains', 'SOURCE_PRESETS'],
        },
      ],
      // Wir nutzen JSX ohne PropTypes (kein TS) — Regel ausschalten,
      // statt jede Komponente zu annotieren.
      'react/prop-types': 'off',
      // Im React-17+-JSX-Transform brauchen wir kein React import.
      'react/react-in-jsx-scope': 'off',
      // Unbenutzte Variablen sind ein Bug — außer mit _ Prefix.
      'no-unused-vars': ['warn', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
      // Console.log soll im Code nicht stehen bleiben; warn statt error.
      'no-console': ['warn', { allow: ['warn', 'error'] }],
    },
  },
]
