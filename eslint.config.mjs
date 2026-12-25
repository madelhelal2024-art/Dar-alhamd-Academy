import { dirname } from 'path';
import { fileURLToPath } from 'url';
import { FlatCompat } from '@eslint/eslintrc';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends('next/core-web-vitals', 'next/typescript', 'prettier'),
  {
    rules: {
      'no-console': 'error',
      '@typescript-eslint/no-explicit-any': 'error',
    },
  },
  {
    // Atomic design: atoms never import from higher levels.
    files: ['src/components/atoms/**'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            '@/components/molecules/*',
            '@/components/organisms/*',
            '@/components/templates/*',
          ],
        },
      ],
    },
  },
  {
    files: ['src/components/molecules/**'],
    rules: {
      'no-restricted-imports': [
        'error',
        { patterns: ['@/components/organisms/*', '@/components/templates/*'] },
      ],
    },
  },
  {
    files: ['src/components/organisms/**'],
    rules: {
      'no-restricted-imports': ['error', { patterns: ['@/components/templates/*'] }],
    },
  },
  {
    ignores: ['node_modules/**', '.next/**', 'out/**', 'build/**', 'next-env.d.ts'],
  },
];

export default eslintConfig;
