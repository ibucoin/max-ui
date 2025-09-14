<script setup lang="ts">
import CodePreview from '~/components/CodePreview.vue'
import LandingPage from '~/components/templates/landing-page/LandingPage.vue'

definePageMeta({
  layout: 'demo'
})

useHead({
  title: 'Landing Page - Max UI Templates',
})

// 代码示例
const basicLandingPageCode = `<script setup>
import LandingPage from '~/components/templates/landing-page/LandingPage.vue'

const handleHeroAction = (action) => {
  console.log(\`Hero \${action} button clicked\`)
}

const handleFeatureClick = (feature) => {
  console.log('Feature clicked:', feature)
}
<` + `/script>

<template>
  <LandingPage
    @hero-action="handleHeroAction"
    @feature-click="handleFeatureClick"
  />
</template>`

const customLandingPageCode = `<script setup>
import LandingPage from '~/components/templates/landing-page/LandingPage.vue'

const customHeroConfig = {
  title: 'TechCorp - 技术驱动未来',
  subtitle: '创新科技公司',
  description: '我们专注于为企业提供前沿的技术解决方案，助力数字化转型。',
  primaryButtonText: '了解方案',
  secondaryButtonText: '联系我们',
}

const customFeatures = [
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
]
<` + `/script>

<template>
  <LandingPage
    brand="TechCorp"
    :hero-config="customHeroConfig"
    :features="customFeatures"
    @hero-action="handleHeroAction"
    @feature-click="handleFeatureClick"
  />
</template>`

// 事件处理
const handleHeroAction = (action: 'primary' | 'secondary') => {
  console.log(`Hero ${action} button clicked`)
}

const handleFeatureClick = (feature: any) => {
  console.log('Feature clicked:', feature)
}

// 自定义配置
const customHeroConfig = {
  title: 'TechCorp - 技术驱动未来',
  subtitle: '创新科技公司',
  description: '我们专注于为企业提供前沿的技术解决方案，助力数字化转型。',
  primaryButtonText: '了解方案',
  secondaryButtonText: '联系我们',
}

const customFeatures = [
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
]
</script>

<template>
  <div class="space-y-8">
    <!-- 页面标题 -->
    <div class="space-y-2">
      <h1 class="text-3xl font-bold text-foreground">
        Landing Page
      </h1>
      <p class="text-lg text-muted-foreground">
        完整的落地页模板，包含导航栏、Hero区块、功能展示和页脚等区块。
      </p>
    </div>

    <!-- 基础落地页 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        基础落地页
      </h2>
      <p class="text-muted-foreground">
        默认配置的落地页模板，包含所有基本元素。
      </p>

      <CodePreview :code="basicLandingPageCode" title="基础落地页">
        <div class="border border-border rounded-lg overflow-hidden">
          <div class="max-h-96 overflow-y-auto">
            <LandingPage
              @hero-action="handleHeroAction"
              @feature-click="handleFeatureClick"
            />
          </div>
        </div>
      </CodePreview>
    </section>

    <!-- 自定义落地页 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        自定义落地页
      </h2>
      <p class="text-muted-foreground">
        自定义品牌、Hero内容和功能特性的落地页。
      </p>

      <CodePreview :code="customLandingPageCode" title="自定义落地页">
        <div class="border border-border rounded-lg overflow-hidden">
          <div class="max-h-96 overflow-y-auto">
            <LandingPage
              brand="TechCorp"
              :hero-config="customHeroConfig"
              :features="customFeatures"
              @hero-action="handleHeroAction"
              @feature-click="handleFeatureClick"
            />
          </div>
        </div>
      </CodePreview>
    </section>

    <!-- API 文档 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        API 文档
      </h2>

      <div class="space-y-6">
        <!-- Props -->
        <div>
          <h3 class="text-lg font-semibold mb-3">
            Props
          </h3>
          <div class="overflow-x-auto">
            <table class="w-full border-collapse border border-border">
              <thead>
                <tr class="bg-muted">
                  <th class="border border-border px-4 py-2 text-left">属性</th>
                  <th class="border border-border px-4 py-2 text-left">类型</th>
                  <th class="border border-border px-4 py-2 text-left">默认值</th>
                  <th class="border border-border px-4 py-2 text-left">说明</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td class="border border-border px-4 py-2 font-mono text-sm">brand</td>
                  <td class="border border-border px-4 py-2 font-mono text-sm">string</td>
                  <td class="border border-border px-4 py-2 font-mono text-sm">'Your Brand'</td>
                  <td class="border border-border px-4 py-2">品牌名称</td>
                </tr>
                <tr>
                  <td class="border border-border px-4 py-2 font-mono text-sm">navLinks</td>
                  <td class="border border-border px-4 py-2 font-mono text-sm">Array</td>
                  <td class="border border-border px-4 py-2 font-mono text-sm">默认导航链接</td>
                  <td class="border border-border px-4 py-2">导航链接配置</td>
                </tr>
                <tr>
                  <td class="border border-border px-4 py-2 font-mono text-sm">heroConfig</td>
                  <td class="border border-border px-4 py-2 font-mono text-sm">Object</td>
                  <td class="border border-border px-4 py-2 font-mono text-sm">默认Hero配置</td>
                  <td class="border border-border px-4 py-2">Hero区块配置</td>
                </tr>
                <tr>
                  <td class="border border-border px-4 py-2 font-mono text-sm">features</td>
                  <td class="border border-border px-4 py-2 font-mono text-sm">Array</td>
                  <td class="border border-border px-4 py-2 font-mono text-sm">默认功能特性</td>
                  <td class="border border-border px-4 py-2">功能特性列表</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Events -->
        <div>
          <h3 class="text-lg font-semibold mb-3">
            Events
          </h3>
          <div class="overflow-x-auto">
            <table class="w-full border-collapse border border-border">
              <thead>
                <tr class="bg-muted">
                  <th class="border border-border px-4 py-2 text-left">事件名</th>
                  <th class="border border-border px-4 py-2 text-left">说明</th>
                  <th class="border border-border px-4 py-2 text-left">回调参数</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td class="border border-border px-4 py-2 font-mono text-sm">hero-action</td>
                  <td class="border border-border px-4 py-2">Hero区块按钮点击事件</td>
                  <td class="border border-border px-4 py-2">action: 'primary' | 'secondary'</td>
                </tr>
                <tr>
                  <td class="border border-border px-4 py-2 font-mono text-sm">feature-click</td>
                  <td class="border border-border px-4 py-2">功能特性点击事件</td>
                  <td class="border border-border px-4 py-2">feature: Object</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- 组件结构 -->
        <div>
          <h3 class="text-lg font-semibold mb-3">
            组件结构
          </h3>
          <div class="bg-muted p-4 rounded-lg">
            <pre class="text-sm"><code>LandingPage
├── Navbar (固定导航栏)
├── HeroSection (英雄区块)
├── Features Section (功能展示)
├── CTA Section (行动号召)
└── Footer (页脚)</code></pre>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
