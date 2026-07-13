import js from '@eslint/js';
import pluginVue from 'eslint-plugin-vue';
import globals from 'globals';

export default [
  js.configs.recommended,
  ...pluginVue.configs['flat/recommended'],

  {
    files: ['**/*.{js,mjs,cjs,vue}'],

    languageOptions: {
      globals: globals.browser,
    },

    rules: {
      /*
       * ===========================================================
       * Keep these strict
       * ===========================================================
       */

      'no-unused-vars': 'warn',
      'no-undef': 'error',

      /*
       * ===========================================================
       * Relax Vue style rules
       * ===========================================================
       */

      'vue/max-attributes-per-line': 'off',

      'vue/singleline-html-element-content-newline': 'off',

      'vue/html-self-closing': 'off',

      'vue/attributes-order': 'off',

      /*
       * ===========================================================
       * Component naming
       * ===========================================================
       */

      'vue/multi-word-component-names': 'off',

      /*
       * ===========================================================
       * Props
       * ===========================================================
       */

      'vue/require-default-prop': 'off',

      'vue/require-prop-types': 'off',
    },
  },
];
