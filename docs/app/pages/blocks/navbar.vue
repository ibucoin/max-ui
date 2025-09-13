<script setup lang="ts">
import CodePreview from '@/components/CodePreview.vue'
import Navbar from '@/components/blocks/navbar/Navbar.vue'

useHead({
  title: 'Navbar - Max UI Blocks',
})

// 代码示例
const navbarCode = `<script setup>
import Navbar from '@/components/blocks/navbar/Navbar.vue'
<` + `/script>

<template>
  <Navbar :fixed="true">
    <template #logo>
      <h1 class="text-xl font-semibold text-foreground">
        Brand Name
      </h1>
    </template>

    <template #navigation>
      <div class="flex space-x-8">
        <a href="/" class="px-3 py-2 text-sm font-medium rounded-md bg-primary text-primary-foreground">
          Home
        </a>
        <a href="/about" class="px-3 py-2 text-sm font-medium rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary">
          About
        </a>
        <a href="/services" class="px-3 py-2 text-sm font-medium rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary">
          Services
        </a>
        <a href="/contact" class="px-3 py-2 text-sm font-medium rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary">
          Contact
        </a>
      </div>
    </template>

    <template #actions>
      <button class="px-4 py-2 text-sm font-medium rounded-md bg-primary text-primary-foreground">
        Get Started
      </button>
    </template>
  </Navbar>
</template>`
</script>

<template>
  <div class="space-y-8">
    <!-- 页面标题 -->
    <div class="space-y-2">
      <h1 class="text-3xl font-bold text-foreground">
        Navbar
      </h1>
      <p class="text-lg text-muted-foreground">
        响应式导航栏组件，使用slot自定义内容，支持固定定位和透明背景。
      </p>
    </div>

    <!-- 基础演示 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        基础用法
      </h2>
      <p class="text-muted-foreground">
        通过slot自定义logo、导航和操作区域的内容。
      </p>

      <CodePreview :code="navbarCode" title="Navbar 组件">
        <div class="border border-border rounded-lg overflow-hidden">
          <Navbar :fixed="false">
            <template #logo>
              <h1 class="text-xl font-semibold text-foreground">
                Brand Name
              </h1>
            </template>

            <template #navigation>
              <div class="flex space-x-8">
                <a href="/" class="px-3 py-2 text-sm font-medium rounded-md bg-primary text-primary-foreground">
                  Home
                </a>
                <a href="/about" class="px-3 py-2 text-sm font-medium rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary">
                  About
                </a>
                <a href="/services" class="px-3 py-2 text-sm font-medium rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary">
                  Services
                </a>
                <a href="/contact" class="px-3 py-2 text-sm font-medium rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary">
                  Contact
                </a>
              </div>
            </template>

            <template #actions>
              <button class="px-4 py-2 text-sm font-medium rounded-md bg-primary text-primary-foreground">
                Get Started
              </button>
            </template>
          </Navbar>
        </div>
      </CodePreview>
    </section>
  </div>
</template>
