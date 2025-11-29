module.exports = {
  root: true,
  env: { browser: true, es2021: true },
  extends: [
    "eslint:recommended",
    "plugin:react/recommended",
    "plugin:react-hooks/recommended"
  ],
  parserOptions: {
    ecmaVersion: "latest",
    sourceType: "module"
  },
  settings: {
    react: { version: "detect" }
  },
  rules: {
    // Disable wrong rules for React-Three-Fiber
    "react/no-unknown-property": "off",
    "react/no-unescaped-entities": "off",
    "react/prop-types": "off",
    "no-unused-vars": "off",
    "react-hooks/exhaustive-deps": "off"
  }
};
