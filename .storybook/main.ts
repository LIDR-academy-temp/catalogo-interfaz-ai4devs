import type { StorybookConfig } from '@storybook/react-vite'

const config: StorybookConfig = {
  stories: ['../lecciones/**/*.stories.tsx'],
  addons: ['@storybook/addon-vitest', '@storybook/addon-a11y'],
  framework: '@storybook/react-vite',
  core: { disableTelemetry: true },
  // React se sirve empaquetado: sin esto, el navegador recibe su versión sin empaquetar y
  // falla con «does not provide an export named 'default'».
  viteFinal: (config) => ({
    ...config,
    optimizeDeps: {
      ...config.optimizeDeps,
      include: [...(config.optimizeDeps?.include ?? []), 'react', 'react-dom', 'react/jsx-runtime', 'react/jsx-dev-runtime'],
    },
  }),
}
export default config
