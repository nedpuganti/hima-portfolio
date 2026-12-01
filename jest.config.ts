/* eslint-disable */
export default {
  displayName: 'hima-portfolio',
  // preset: './jest.preset.js',
  moduleNameMapper: {},
  setupFilesAfterEnv: ['<rootDir>/src/test-setup.ts'],
  globals: {},
  // coverageDirectory: './coverage/provider-ui',
  collectCoverage: true,
  // coverageReporters: ['ts', 'js', 'html', 'json', 'mjs'],
  // collectCoverageFrom: ['**/*.{js,jsx}', '!**/node_modules/**', '!**/vendor/**'],
  passWithNoTests: true,
  testTimeout: 15000,
  transform: {
    '^.+\\.(ts|mjs|js|html)$': [
      'jest-preset-angular',
      {
        tsconfig: '<rootDir>/tsconfig.spec.json',
        stringifyContentPathRegex: '\\.(html|svg)$'
      }
    ]
  },
  transformIgnorePatterns: ['node_modules/(?!.*\\.mjs$)'],
  snapshotSerializers: [
    'jest-preset-angular/build/serializers/no-ng-attributes',
    'jest-preset-angular/build/serializers/ng-snapshot',
    'jest-preset-angular/build/serializers/html-comment'
  ],
  testEnvironment: 'jsdom'
};
