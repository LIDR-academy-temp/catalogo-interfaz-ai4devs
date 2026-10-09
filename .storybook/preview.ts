import type { Preview } from '@storybook/react-vite'

const preview: Preview = {
  parameters: {
    // Las comprobaciones de accesibilidad solo informan; la lección 4 las lanza aparte.
    a11y: { test: 'todo' },
  },
}
export default preview
