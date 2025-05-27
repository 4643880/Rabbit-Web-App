import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import filenamesSimple from 'eslint-plugin-filenames-simple';
import prettier from 'eslint-config-prettier';

export default [
  {
    ignores: [
      'dist',
      '**/*.css',
      '**/*.json',
      '**/*.md',
      '**/*.svg',
      '**/*.html',
      '**/*.config.js',
      '**/*.config.ts'
    ]
  },
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
      parserOptions: {
        ecmaVersion: 'latest',
        ecmaFeatures: { jsx: true },
        sourceType: 'module'
      }
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
      'filenames-simple': filenamesSimple
    },
    rules: {
      ...js.configs.recommended.rules,
      ...reactHooks.configs.recommended.rules,
      'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]' }],
      'react-refresh/only-export-components': [
        'warn',
        { allowConstantExport: true }
      ],
      ...prettier.rules // ✅ disables ESLint rules that conflict with Prettier
    }
  },
  {
    files: ['src/components/**/*.{js,jsx,tsx}', 'src/*.{js,jsx,tsx}'],
    plugins: {
      'filenames-simple': filenamesSimple
    },
    rules: {
      'filenames-simple/naming-convention': ['warn', { rule: 'PascalCase' }]
    }
  },
  {
    files: ['**/*.{js,ts,jsx,tsx}'],
    ignores: ['src/components/**/*.{js,jsx,tsx}', 'src/*.{js,jsx,tsx}'],
    plugins: {
      'filenames-simple': filenamesSimple
    },
    rules: {
      'filenames-simple/naming-convention': ['warn', { rule: 'kebab-case' }]
    }
  },
  {
    files: ['src/main.{js,jsx,tsx}'],
    rules: {
      'filenames-simple/naming-convention': ['off']
    }
  }
];
