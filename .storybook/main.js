// Storybook de EKOA: muestra tokens, guía y componentes a partir del repositorio.
export default {
  stories: ['../stories/**/*.mdx', '../stories/**/*.stories.jsx'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  framework: '@storybook/react-vite',
  core: { disableTelemetry: true },
};
