

/** @type { import('@storybook/server-webpack5').StorybookConfig } */
const config = {
  "stories": [
    "../web/**/*.mdx",
    "../web/**/*.stories.@(json|yaml|yml)"
  ],
  core: {
    disableTelemetry: true,
  },
  "addons": [
    "@storybook/addon-webpack5-compiler-swc"
  ],
  "framework": {
    "name": "@storybook/server-webpack5",
    "options": {}
  }
};
export default config;
