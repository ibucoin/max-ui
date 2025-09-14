// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  ssr: false,
  modules: [
    '@unocss/nuxt',
    '@vueuse/nuxt',
    '@pinia/nuxt',
  ],
  components: false, // 禁用自动组件导入
  css: [
    '~/assets/css/theme.css',
  ],
  alias: {
    '~/components': './app/components',
    '~/assets': './app/assets',
  },

})
