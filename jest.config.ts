
import type { Config } from "jest";

const config: Config = {
  testEnvironment: "jsdom",

  roots: ["<rootDir>/src"],

  testMatch: ["**/*.test.ts", "**/*.test.tsx"],

  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],

  moduleFileExtensions: ["ts", "tsx", "js", "jsx"],

  transform: {
    "^.+\\.tsx?$": [
      "ts-jest",
      {
        tsconfig: {
          target: "ES2020",
          module: "CommonJS",
          jsx: "react-jsx",
          esModuleInterop: true,
        },
        diagnostics: false,
      },
    ],
  },
};

export default config;
