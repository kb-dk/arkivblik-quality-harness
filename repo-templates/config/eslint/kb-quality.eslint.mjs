// Spread into your eslint.config.mjs: export default [...existing, ...kbQuality]
// Replace the [placeholders] with the real names in your repo.
import pluginVue from 'eslint-plugin-vue';

export default [
  ...pluginVue.configs['flat/recommended'],
  {
    files: ['**/*.vue', '**/*.ts'],
    rules: {
      // No v-html with unsanitised data. Disable per line only with the sanitiser and a comment.
      'vue/no-v-html': 'error',
      // Every API call goes through the shared API client.
      'no-restricted-globals': ['error', { name: 'fetch', message: 'Use [shared API client] so the call carries the auth token.' }],
      'no-restricted-imports': ['error', {
        paths: [{ name: 'axios', message: 'Use [shared API client] so the call carries the auth token.' }]
      }],
      'vue/block-lang': ['error', { script: { lang: 'ts' } }]
    }
  },
  {
    // The shared client itself may use axios/fetch.
    files: ['[path/to/shared/api/client].ts'],
    rules: { 'no-restricted-globals': 'off', 'no-restricted-imports': 'off' }
  }
  // Test-id rule: add a custom rule or eslint-plugin-vue's vue/no-restricted-syntax for
  // interactable components without data-testid, matching your component set.
];
