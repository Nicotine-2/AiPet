import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import federation from '@originjs/vite-plugin-federation'

export default defineConfig({
  plugins: [
    vue(),
    federation({
      name: 'AiPetPlugin',
      filename: 'remoteEntry.js',
      exposes: {
        './AgentPet': './src/AgentPet.vue',
        './Config': './src/Config.vue',
      },
      shared: {
        vue: { requiredVersion: false },
        vuetify: { requiredVersion: false },
        'vuetify/styles': { requiredVersion: false },
      },
    }),
  ],
  build: {
    target: 'esnext',
    minify: false,
    cssCodeSplit: true,
  },
})