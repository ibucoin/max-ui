<script setup lang="ts">
import { computed, defineAsyncComponent, ref } from 'vue'

// 当前选中的组件
const activeComponent = ref('navbar')

// Blocks组件列表
const components = [
  { id: 'navbar', name: 'Navbar', component: defineAsyncComponent(() => import('@/pages/blocks/navbar.vue')) },
  { id: 'hero-section', name: 'Hero Section', component: defineAsyncComponent(() => import('@/pages/blocks/hero-section.vue')) },
  { id: 'feature-grid', name: 'Feature Grid', component: defineAsyncComponent(() => import('@/pages/blocks/feature-grid.vue')) },
  { id: 'footer', name: 'Footer', component: defineAsyncComponent(() => import('@/pages/blocks/footer.vue')) },
]

// 当前组件
const currentComponent = computed(() => {
  return components.find(c => c.id === activeComponent.value)
})

useHead({
  title: 'Blocks - Max UI',
})
</script>

<template>
  <div class="min-h-screen bg-background">
    <!-- 顶部导航栏 -->
    <header class="border-b border-border bg-background/95 backdrop-blur sticky top-0 z-50">
      <div class="container mx-auto px-6">
        <div class="flex items-center h-16">
          <!-- 品牌Logo -->
          <h1 class="text-xl font-semibold text-foreground">
            Max UI
          </h1>

          <!-- 主导航 -->
          <nav class="ml-8 flex space-x-8">
            <NuxtLink
              to="/ui"
              class="px-3 py-2 text-sm font-medium rounded-md transition-colors text-muted-foreground hover:text-foreground hover:bg-secondary"
            >
              UI Components
            </NuxtLink>
            <NuxtLink
              to="/blocks"
              class="px-3 py-2 text-sm font-medium rounded-md transition-colors bg-primary text-primary-foreground"
            >
              Blocks
            </NuxtLink>
            <NuxtLink
              to="/templates"
              class="px-3 py-2 text-sm font-medium rounded-md transition-colors text-muted-foreground hover:text-foreground hover:bg-secondary"
            >
              Templates
            </NuxtLink>
          </nav>

          <!-- 右侧信息 -->
          <div class="ml-auto">
            <span class="text-sm text-muted-foreground">复合组件，基于UI组件构建的功能块</span>
          </div>
        </div>
      </div>
    </header>

    <!-- 主要内容区域 -->
    <div class="container mx-auto px-6 py-6">
      <div class="grid grid-cols-12 gap-6">
        <!-- 左侧导航 -->
        <aside class="col-span-3">
          <nav class="sticky top-24">
            <div class="space-y-2">
              <h3 class="text-sm font-medium text-foreground mb-3">
                Block Components
              </h3>
              <ul class="space-y-1">
                <li v-for="item in components" :key="item.id">
                  <button
                    class="w-full text-left block px-3 py-2 text-sm rounded-md transition-colors hover:bg-secondary hover:text-secondary-foreground"
                    :class="activeComponent === item.id ? 'bg-secondary text-secondary-foreground' : ''"
                    @click="activeComponent = item.id"
                  >
                    {{ item.name }}
                  </button>
                </li>
              </ul>
            </div>
          </nav>
        </aside>

        <!-- 右侧内容区域 -->
        <main class="col-span-9">
          <div class="bg-background rounded-lg border border-border p-6">
            <component 
              v-if="currentComponent" 
              :is="currentComponent.component" 
            />
            <div v-else class="flex items-center justify-center h-64">
              <div class="text-muted-foreground">
                请选择一个组件
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  </div>
</template>
