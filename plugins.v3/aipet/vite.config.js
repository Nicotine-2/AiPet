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
    // 👇 加上下面这一段 lib 配置，告诉 Vite 按组件库模式打包，不再需要 index.html
    lib: {
      entry: path.resolve(__dirname, 'src/Config.vue'),
      name: 'AiPetPlugin',
      formats: ['es'],
      fileName: () => 'assets/main.js'
    },
  }
})