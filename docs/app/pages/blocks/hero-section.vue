<script setup lang="ts">
import CodePreview from '~/components/CodePreview.vue'
import HeroSection from '~/components/blocks/hero-section/HeroSection.vue'

definePageMeta({
  layout: 'demo'
})

useHead({
  title: 'Hero Section - Max UI Blocks',
})

// 代码示例
const basicHeroCode = `<script setup>
import HeroSection from '~/components/blocks/hero-section/HeroSection.vue'

const handlePrimaryClick = () => {
  console.log('Primary button clicked')
}

const handleSecondaryClick = () => {
  console.log('Secondary button clicked')
}
<` + `/script>

<template>
  <HeroSection
    @primary-click="handlePrimaryClick"
    @secondary-click="handleSecondaryClick"
  />
</template>`

const customHeroCode = `<script setup>
import HeroSection from '~/components/blocks/hero-section/HeroSection.vue'
<` + `/script>

<template>
  <HeroSection
    title="专业的解决方案"
    subtitle="企业级"
    description="为企业提供专业、可靠的技术解决方案，助力业务快速发展。"
    text-align="left"
    background-color="bg-gradient-to-r from-green-600 to-blue-600"
    @primary-click="handlePrimaryClick"
    @secondary-click="handleSecondaryClick"
  />
</template>`

const rightAlignHeroCode = `<script setup>
import HeroSection from '~/components/blocks/hero-section/HeroSection.vue'
<` + `/script>

<template>
  <HeroSection
    title="创新驱动未来"
    subtitle="前沿技术"
    description="拥抱最新技术趋势，用创新思维解决复杂问题。"
    text-align="right"
    background-color="bg-gradient-to-r from-purple-600 to-pink-600"
    :show-decoration="false"
    @primary-click="handlePrimaryClick"
    @secondary-click="handleSecondaryClick"
  />
</template>`

// 事件处理
const handlePrimaryClick = () => {
  console.log('Primary button clicked')
}

const handleSecondaryClick = () => {
  console.log('Secondary button clicked')
}
</script>

<template>
  <div class="space-y-8">
    <!-- 页面标题 -->
    <div class="space-y-2">
      <h1 class="text-3xl font-bold text-foreground">
        Hero Section
      </h1>
      <p class="text-lg text-muted-foreground">
        页面顶部的主要展示区块，用于吸引用户注意力和传达核心信息。
      </p>
    </div>

    <!-- 基础Hero区块 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        基础Hero区块
      </h2>
      <p class="text-muted-foreground">
        默认配置的Hero区块，居中对齐，包含标题、副标题、描述和按钮。
      </p>

      <CodePreview :code="basicHeroCode" title="基础Hero区块">
        <div class="border border-border rounded-lg overflow-hidden">
          <HeroSection
            @primary-click="handlePrimaryClick"
            @secondary-click="handleSecondaryClick"
          />
        </div>
      </CodePreview>
    </section>

    <!-- 左对齐Hero -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        左对齐Hero
      </h2>
      <p class="text-muted-foreground">
        左对齐的Hero区块，适合企业级应用。
      </p>

      <CodePreview :code="customHeroCode" title="左对齐Hero">
        <div class="border border-border rounded-lg overflow-hidden">
          <HeroSection
            title="专业的解决方案"
            subtitle="企业级"
            description="为企业提供专业、可靠的技术解决方案，助力业务快速发展。"
            text-align="left"
            background-color="bg-gradient-to-r from-green-600 to-blue-600"
            @primary-click="handlePrimaryClick"
            @secondary-click="handleSecondaryClick"
          />
        </div>
      </CodePreview>
    </section>

    <!-- 右对齐Hero -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        右对齐Hero
      </h2>
      <p class="text-muted-foreground">
        右对齐的Hero区块，无装饰元素。
      </p>

      <CodePreview :code="rightAlignHeroCode" title="右对齐Hero">
        <div class="border border-border rounded-lg overflow-hidden">
          <HeroSection
            title="创新驱动未来"
            subtitle="前沿技术"
            description="拥抱最新技术趋势，用创新思维解决复杂问题。"
            text-align="right"
            background-color="bg-gradient-to-r from-purple-600 to-pink-600"
            :show-decoration="false"
            @primary-click="handlePrimaryClick"
            @secondary-click="handleSecondaryClick"
          />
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
                  <td class="border border-border px-4 py-2 font-mono text-sm">title</td>
                  <td class="border border-border px-4 py-2 font-mono text-sm">string</td>
                  <td class="border border-border px-4 py-2 font-mono text-sm">'构建现代化的应用程序'</td>
                  <td class="border border-border px-4 py-2">主标题</td>
                </tr>
                <tr>
                  <td class="border border-border px-4 py-2 font-mono text-sm">subtitle</td>
                  <td class="border border-border px-4 py-2 font-mono text-sm">string</td>
                  <td class="border border-border px-4 py-2 font-mono text-sm">'快速、可靠、易用'</td>
                  <td class="border border-border px-4 py-2">副标题</td>
                </tr>
                <tr>
                  <td class="border border-border px-4 py-2 font-mono text-sm">description</td>
                  <td class="border border-border px-4 py-2 font-mono text-sm">string</td>
                  <td class="border border-border px-4 py-2 font-mono text-sm">默认描述</td>
                  <td class="border border-border px-4 py-2">描述文本</td>
                </tr>
                <tr>
                  <td class="border border-border px-4 py-2 font-mono text-sm">textAlign</td>
                  <td class="border border-border px-4 py-2 font-mono text-sm">'left' | 'center' | 'right'</td>
                  <td class="border border-border px-4 py-2 font-mono text-sm">'center'</td>
                  <td class="border border-border px-4 py-2">文本对齐方式</td>
                </tr>
                <tr>
                  <td class="border border-border px-4 py-2 font-mono text-sm">backgroundColor</td>
                  <td class="border border-border px-4 py-2 font-mono text-sm">string</td>
                  <td class="border border-border px-4 py-2 font-mono text-sm">'bg-gradient-to-r from-blue-600 to-purple-600'</td>
                  <td class="border border-border px-4 py-2">背景颜色类名</td>
                </tr>
                <tr>
                  <td class="border border-border px-4 py-2 font-mono text-sm">showDecoration</td>
                  <td class="border border-border px-4 py-2 font-mono text-sm">boolean</td>
                  <td class="border border-border px-4 py-2 font-mono text-sm">true</td>
                  <td class="border border-border px-4 py-2">是否显示装饰元素</td>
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
                  <td class="border border-border px-4 py-2 font-mono text-sm">primary-click</td>
                  <td class="border border-border px-4 py-2">主按钮点击事件</td>
                  <td class="border border-border px-4 py-2">-</td>
                </tr>
                <tr>
                  <td class="border border-border px-4 py-2 font-mono text-sm">secondary-click</td>
                  <td class="border border-border px-4 py-2">次按钮点击事件</td>
                  <td class="border border-border px-4 py-2">-</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
