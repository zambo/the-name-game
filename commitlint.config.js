export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [
      2,
      'always',
      [
        'feat', // new feature
        'fix', // bug fix
        'docs', // documentation
        'style', // formatting, missing semicolons, etc (no code change)
        'refactor', // refactoring production code
        'test', // adding tests, refactoring test; no production code change
        'chore', // updating build tasks, package manager configs, etc
        'perf', // performance improvements
        'ci', // CI related changes
        'build', // build system or external dependencies
        'revert', // revert previous commit
      ],
    ],
    'scope-case': [2, 'always', 'lower-case'],
    'subject-case': [2, 'always', 'lower-case'],
    'subject-empty': [2, 'never'],
    'subject-full-stop': [2, 'never', '.'],
    'header-max-length': [2, 'always', 72],
  },
};
