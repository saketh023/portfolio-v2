import astro from 'eslint-plugin-astro';
import ts from 'typescript-eslint';

export default [
  { ignores: ['dist/**', '.astro/**', 'playwright-report/**', 'test-results/**', 'design-reference/**'] },
  ...ts.configs.recommended,
  ...astro.configs['flat/recommended'],
];
