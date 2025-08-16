import js from '@eslint/js';
import globals from 'globals';
import filenamesSimple from 'eslint-plugin-filenames-simple';
import prettier from 'eslint-config-prettier';

export default [
  {
    ignores: [
      'dist',
      'node_modules',
      'coverage',
      '**/*.log'
    ]
  },
  {
    files: ['**/*.{js,ts}'],
    languageOptions: {
      ecmaVersion: 2021,
      globals: globals.node, // ✅ Node.js environment
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module'
      }
    },
    plugins: {
      'filenames-simple': filenamesSimple
    },
    rules: {
      ...js.configs.recommended.rules,
      'no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
      'filenames-simple/naming-convention': ['warn', { rule: 'kebab-case' }],
      ...prettier.rules // disable ESLint rules that conflict with Prettier
    }
  }
];
