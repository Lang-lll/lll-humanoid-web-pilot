import { defineConfig } from '@l-comedy/core'

export default defineConfig({
  plugins: ['route', 'redux-toolkit'],
  port: 9000,
  html: {
    title: 'Humanoid pilot',
    htmlWebpackOptions: {
      meta: {
        viewport: 'width=device-width, initial-scale=1.0',
      },
    },
  },
  route: {
    routes: [
      {
        path: '/pilot',
        component: '@/views/pilot/Pilot',
      },
    ],
  },
})
