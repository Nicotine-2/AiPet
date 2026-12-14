import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { federation } from '@module-federation/vite'
import path from 'path'

export default defineConfig({
  plugins: [
    vue(),
    federation({
      name: 'AiPetPlugin',
      filename: 'assets/remoteEntry.js',
      format: 'esm',
      exposes: {
        './AgentPet': './src/AgentPet.vue',
        './Config': './src/Config.vue',
      },
      shared: {
        vue: { requiredVersion: false, generate: false, singleton: true },
        vuetify: { requiredVersion: false, generate: false, singleton: true },
        'vuetify/styles': { requiredVersion: false, generate: false, singleton: true },
      },
    }),
  ],
  build: {
    target: 'esnext',
    minify: false,
    cssCodeSplit: true,
    emptyOutDir: true,
    rollupOptions: {
      output: {
        entryFileNames: 'assets/[name].js',
        chunkFileNames: 'assets/[name].js',
        assetFileNames: 'assets/[name].[ext]'
      }
    },
    lib: {
      entry: path.resolve(__dirname, 'src/Config.vue'),
      name: 'AiPetPlugin',
      formats: ['es'],
      fileName: () => 'assets/main.js'
    },
  }
})