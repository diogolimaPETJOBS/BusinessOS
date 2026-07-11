import type { Decorator, Preview } from '@storybook/nextjs-vite'

import '../app/globals.css'

/**
 * Applies the app's font stack (font-sans -> var(--font-inter)) to every
 * story. `next/font/google` itself can't run outside Next's own compiler,
 * so Inter is loaded as a regular Google Fonts stylesheet in
 * `.storybook/preview-head.html` and mapped onto the same `--font-inter`
 * CSS variable the app's Tailwind config already points `font-sans` at.
 */
const withFontSans: Decorator = (Story) => (
  <div className="font-sans antialiased">
    <Story />
  </div>
)

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: 'todo',
    },

    // Components under test (AppSidebar) use next/navigation, which is
    // only mockable in App Router mode.
    nextjs: {
      appDirectory: true,
    },
  },
  decorators: [withFontSans],
}

export default preview
