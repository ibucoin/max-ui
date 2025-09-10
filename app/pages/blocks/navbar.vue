<script setup lang="ts">
import CodePreview from '@/components/CodePreview.vue'
import Navbar from '@/components/blocks/navbar/Navbar.vue'

definePageMeta({
  layout: 'demo'
})

useHead({
  title: 'Navbar - Max UI Blocks',
})

// 代码示例
const basicNavbarCode = `<script setup>
import Navbar from '@/components/blocks/navbar/Navbar.vue'
<` + `/script>

<template>
  <Navbar />
</template>`

const customNavbarCode = `<script setup>
import Navbar from '@/components/blocks/navbar/Navbar.vue'

const customLinks = [
  { label: 'Home', href: '/', active: true },
  { label: 'Features', href: '/features' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Contact', href: '/contact' },
]
<` + `/script>

<template>
  <Navbar
    brand="Custom Brand"
    :links="customLinks"
    :show-auth="false"
  />
</template>`

const transparentNavbarCode = `<script setup>
import Navbar from '@/components/blocks/navbar/Navbar.vue'
<` + `/script>

<template>
  <Navbar
    brand="Transparent"
    :transparent="true"
  />
</template>`

const fixedNavbarCode = `<script setup>
import Navbar from '@/components/blocks/navbar/Navbar.vue'
<` + `/script>

<template>
  <Navbar
    brand="Fixed Brand"
    :fixed="true"
  />
</template>`

// 自定义链接配置
const customLinks = [
  { label: 'Home', href: '/', active: true },
  { label: 'Features', href: '/features' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Contact', href: '/contact' },
]
</script>

<template>
  <div class="space-y-8">
    <!-- 页面标题 -->
    <div class="space-y-2">
      <h1 class="text-3xl font-bold text-foreground">
        Navbar
      </h1>
      <p class="text-lg text-muted-foreground">
        响应式导航栏组件，支持移动端菜单、品牌展示和认证按钮。
      </p>
    </div>

    <!-- 基础导航栏 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        基础导航栏
      </h2>
      <p class="text-muted-foreground">
        默认配置的导航栏，包含品牌名称、导航链接和认证按钮。
      </p>

      <CodePreview :code="basicNavbarCode" title="基础导航栏">
        <div class="border border-border rounded-lg overflow-hidden">
          <Navbar />
        </div>
      </CodePreview>
    </section>

    <!-- 自定义链接 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        自定义链接
      </h2>
      <p class="text-muted-foreground">
        自定义导航链接和品牌名称，隐藏认证按钮。
      </p>

      <CodePreview :code="customNavbarCode" title="自定义链接">
        <div class="border border-border rounded-lg overflow-hidden">
          <Navbar
            brand="Custom Brand"
            :links="customLinks"
            :show-auth="false"
          />
        </div>
      </CodePreview>
    </section>

    <!-- 透明导航栏 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        透明导航栏
      </h2>
      <p class="text-muted-foreground">
        透明背景的导航栏，适用于有背景图片的页面。
      </p>

      <CodePreview :code="transparentNavbarCode" title="透明导航栏">
        <div class="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg overflow-hidden">
          <Navbar
            brand="Transparent"
            :transparent="true"
          />
        </div>
      </CodePreview>
    </section>

    <!-- 固定导航栏 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        固定导航栏
      </h2>
      <p class="text-muted-foreground">
        固定在页面顶部的导航栏。
      </p>

      <CodePreview :code="fixedNavbarCode" title="固定导航栏">
        <div class="border border-border rounded-lg overflow-hidden relative h-32">
          <Navbar
            brand="Fixed Brand"
            :fixed="false"
          />
          <div class="p-4 text-sm text-muted-foreground">
            注意：在实际使用中，fixed导航栏会固定在浏览器顶部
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
                  <td class="border border-border px-4 py-2 font-mono text-sm">'Brand'</td>
                  <td class="border border-border px-4 py-2">品牌名称</td>
                </tr>
                <tr>
                  <td class="border border-border px-4 py-2 font-mono text-sm">links</td>
                  <td class="border border-border px-4 py-2 font-mono text-sm">Array</td>
                  <td class="border border-border px-4 py-2 font-mono text-sm">默认链接</td>
                  <td class="border border-border px-4 py-2">导航链接数组</td>
                </tr>
                <tr>
                  <td class="border border-border px-4 py-2 font-mono text-sm">showAuth</td>
                  <td class="border border-border px-4 py-2 font-mono text-sm">boolean</td>
                  <td class="border border-border px-4 py-2 font-mono text-sm">true</td>
                  <td class="border border-border px-4 py-2">是否显示认证按钮</td>
                </tr>
                <tr>
                  <td class="border border-border px-4 py-2 font-mono text-sm">fixed</td>
                  <td class="border border-border px-4 py-2 font-mono text-sm">boolean</td>
                  <td class="border border-border px-4 py-2 font-mono text-sm">false</td>
                  <td class="border border-border px-4 py-2">是否固定在顶部</td>
                </tr>
                <tr>
                  <td class="border border-border px-4 py-2 font-mono text-sm">transparent</td>
                  <td class="border border-border px-4 py-2 font-mono text-sm">boolean</td>
                  <td class="border border-border px-4 py-2 font-mono text-sm">false</td>
                  <td class="border border-border px-4 py-2">背景是否透明</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
