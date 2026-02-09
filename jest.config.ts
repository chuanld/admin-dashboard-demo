import type { Config } from 'jest';

const config: Config = {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',

  transform: {
    '^.+\\.(ts|tsx)$': [
      'ts-jest',
      {
        tsconfig: '<rootDir>/tsconfig.jest.json',
      },
    ],
  },

  testMatch: [
    '**/__tests__/**/*.(spec|test).(ts|tsx)',
    '**/?(*.)+(spec|test).(ts|tsx)',
  ],

  moduleFileExtensions: ['ts', 'tsx', 'js'],

  setupFilesAfterEnv: ['<rootDir>/src/setupTests.ts'],
};

export default config;
