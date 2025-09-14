<script setup lang="ts">
import Navbar from '~/components/blocks/navbar/Navbar.vue'
import HeroSection from '~/components/blocks/hero-section/HeroSection.vue'
import Button from '~/components/ui/button/Button.vue'

export interface LandingPageProps {
  // 品牌名称
  brand?: string
  // 导航链接
  navLinks?: Array<{
    label: string
    href: string
    active?: boolean
  }>
  // Hero区块配置
  heroConfig?: {
    title?: string
    subtitle?: string
    description?: string
    primaryButtonText?: string
    secondaryButtonText?: string
  }
  // 功能特性
  features?: Array<{
    title: string
    description: string
    icon?: string
  }>
}

const props = withDefaults(defineProps<LandingPageProps>(), {
  brand: 'Your Brand',
  navLinks: () => [
    { label: '首页', href: '/', active: true },
    { label: '功能', href: '#features' },
    { label: '价格', href: '#pricing' },
    { label: '联系', href: '#contact' },
  ],
  heroConfig: () => ({
    title: '构建现代化的应用程序',
    subtitle: '快速、可靠、易用',
    description: '使用我们的组件库，快速构建美观且功能强大的用户界面。',
    primaryButtonText: '开始使用',
    secondaryButtonText: '了解更多',
  }),
  features: () => [
    {
      title: '快速开发',
      description: '预构建的组件让您能够快速构建应用程序',
      icon: '⚡',
    },
    {
      title: '响应式设计',
      description: '所有组件都支持移动端和桌面端',
      icon: '📱',
    },
    {
      title: '易于定制',
      description: '灵活的主题系统，轻松定制您的品牌风格',
      icon: '🎨',
    },
  ],
})

const emit = defineEmits<{
  heroAction: [action: 'primary' | 'secondary']
  featureClick: [feature: any]
}>()

const handleHeroPrimary = () => {
  emit('heroAction', 'primary')
}

const handleHeroSecondary = () => {
  emit('heroAction', 'secondary')
}
</script>

<template>
  <div class="min-h-screen bg-white">
    <!-- 导航栏 -->
    <Navbar
      :brand="brand"
      :links="navLinks"
      :show-auth="true"
      :fixed="true"
    />

    <!-- Hero 区块 -->
    <div class="pt-16">
      <HeroSection
        v-bind="heroConfig"
        @primary-click="handleHeroPrimary"
        @secondary-click="handleHeroSecondary"
      />
    </div>

    <!-- 功能特性区块 -->
    <section id="features" class="py-20 bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-3xl font-bold text-gray-900 mb-4">
            为什么选择我们？
          </h2>
          <p class="text-lg text-gray-600 max-w-2xl mx-auto">
            我们提供完整的解决方案，帮助您快速构建现代化的应用程序
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div
            v-for="(feature, index) in features"
            :key="index"
            class="text-center p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer"
            @click="emit('featureClick', feature)"
          >
            <div class="text-4xl mb-4">{{ feature.icon }}</div>
            <h3 class="text-xl font-semibold text-gray-900 mb-2">
              {{ feature.title }}
            </h3>
            <p class="text-gray-600">
              {{ feature.description }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA 区块 -->
    <section class="py-20 bg-blue-600">
      <div class="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
        <h2 class="text-3xl font-bold text-white mb-4">
          准备开始了吗？
        </h2>
        <p class="text-xl text-blue-100 mb-8">
          立即开始使用我们的组件库，构建您的下一个项目
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg" 
            class="bg-white text-blue-600 hover:bg-gray-100"
            @click="handleHeroPrimary"
          >
            免费开始
          </Button>
          <Button 
            variant="outline" 
            size="lg"
            class="border-white text-white hover:bg-white hover:text-blue-600"
            @click="handleHeroSecondary"
          >
            查看文档
          </Button>
        </div>
      </div>
    </section>

    <!-- 简单的页脚 -->
    <footer class="bg-gray-900 text-white py-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center">
          <h3 class="text-lg font-semibold mb-4">{{ brand }}</h3>
          <p class="text-gray-400 mb-4">
            构建现代化应用程序的最佳选择
          </p>
          <div class="flex justify-center space-x-6">
            <a href="#" class="text-gray-400 hover:text-white transition-colors">
              关于我们
            </a>
            <a href="#" class="text-gray-400 hover:text-white transition-colors">
              联系我们
            </a>
            <a href="#" class="text-gray-400 hover:text-white transition-colors">
              隐私政策
            </a>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>
