<script setup lang="ts">
import CodePreview from '@/components/CodePreview.vue'
import Button from '@/components/ui/button/Button.vue'

definePageMeta({
  layout: 'demo'
})

useHead({
  title: 'Feature Grid - Max UI Blocks',
})

// 代码示例
const basicFeatureGridCode = `<script setup>
const features = [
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
]
<` + `/script>

<template>
  <section class="py-20 bg-gray-50">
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
</template>`

// 示例数据
const features = [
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
]

const techFeatures = [
  {
    title: '人工智能',
    description: '先进的AI技术为您的业务赋能',
    icon: '🤖',
  },
  {
    title: '云计算',
    description: '可扩展的云基础设施解决方案',
    icon: '☁️',
  },
  {
    title: '数据分析',
    description: '深度数据洞察，驱动业务增长',
    icon: '📊',
  },
  {
    title: '安全保障',
    description: '企业级安全防护，保障数据安全',
    icon: '🔒',
  },
]
</script>

<template>
  <div class="space-y-8">
    <!-- 页面标题 -->
    <div class="space-y-2">
      <h1 class="text-3xl font-bold text-foreground">
        Feature Grid
      </h1>
      <p class="text-lg text-muted-foreground">
        功能特性展示网格，用于展示产品或服务的核心特性。
      </p>
    </div>

    <!-- 基础功能网格 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        基础功能网格
      </h2>
      <p class="text-muted-foreground">
        3列网格布局，展示产品的核心功能特性。
      </p>

      <CodePreview :code="basicFeatureGridCode" title="基础功能网格">
        <section class="py-12 bg-gray-50 rounded-lg">
          <div class="max-w-6xl mx-auto px-4">
            <div class="text-center mb-12">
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
      </CodePreview>
    </section>

    <!-- 4列网格 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        4列网格布局
      </h2>
      <p class="text-muted-foreground">
        4列网格布局，适合展示更多功能特性。
      </p>

      <CodePreview :code="basicFeatureGridCode" title="4列网格">
        <section class="py-12 bg-blue-50 rounded-lg">
          <div class="max-w-6xl mx-auto px-4">
            <div class="text-center mb-12">
              <h2 class="text-3xl font-bold text-gray-900 mb-4">
                技术优势
              </h2>
              <p class="text-lg text-gray-600 max-w-2xl mx-auto">
                领先的技术栈，为您的业务提供强大支撑
              </p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div
                v-for="(feature, index) in techFeatures"
                :key="index"
                class="text-center p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer"
              >
                <div class="text-3xl mb-3">{{ feature.icon }}</div>
                <h3 class="text-lg font-semibold text-gray-900 mb-2">
                  {{ feature.title }}
                </h3>
                <p class="text-sm text-gray-600">
                  {{ feature.description }}
                </p>
              </div>
            </div>
          </div>
        </section>
      </CodePreview>
    </section>

    <!-- 使用说明 -->
    <section class="bg-blue-50 rounded-lg p-6">
      <h2 class="text-xl font-semibold text-gray-900 mb-4">
        使用说明
      </h2>
      <div class="space-y-2 text-sm text-gray-700">
        <p>• <strong>响应式布局</strong>：自动适配移动端和桌面端</p>
        <p>• <strong>灵活配置</strong>：支持3列、4列等不同布局</p>
        <p>• <strong>交互效果</strong>：悬停阴影效果，提升用户体验</p>
        <p>• <strong>易于定制</strong>：可以轻松修改颜色、间距等样式</p>
      </div>
    </section>
  </div>
</template>
