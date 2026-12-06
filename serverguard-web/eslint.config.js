import vue from 'eslint-plugin-vue'
import typescriptParser from '@typescript-eslint/parser'
import vueParser from 'vue-eslint-parser'

export default [
  {
    ignores: ['dist/**', 'node_modules/**', 'coverage/**', '**/*.cjs'],
  },
  ...vue.configs['flat/recommended'].map((config) => ({
    ...config,
    files: config.files ?? ['**/*.vue'],
    rules: {
      ...config.rules,
      'vue/no-v-html': 'off',
    },
    languageOptions: {
      ...config.languageOptions,
      parser: vueParser,
      parserOptions: {
        ...config.languageOptions?.parserOptions,
        parser: typescriptParser,
        ecmaVersion: 'latest',
        sourceType: 'module',
      },
    },
  })),
  {
    files: ['**/*.ts', '**/*.tsx'],
    languageOptions: {
      parser: typescriptParser,
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
      },
    },
  },
]
