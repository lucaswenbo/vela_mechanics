export default [{
  files: ['**/*.js','**/*.cjs','**/*.mjs'],
  languageOptions: { globals: { console:'readonly', setInterval:'readonly', clearInterval:'readonly' } },
  rules: {
    'no-undef':'error', 'no-unused-vars':['error',{caughtErrors:'none'}],
    'no-dupe-keys':'error', 'no-unreachable':'error', 'no-constant-condition':'error',
    'no-fallthrough':'error', 'no-self-assign':'error', 'eqeqeq':'error'
  }
}]
