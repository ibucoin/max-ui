<script setup lang="ts">
import { ref } from 'vue'

export interface NavbarProps {
  // 是否固定在顶部
  fixed?: boolean
  // 背景透明
  transparent?: boolean
}

const props = withDefaults(defineProps<NavbarProps>(), {
  fixed: false,
  transparent: false,
})

// 移动端菜单状态
const isMobileMenuOpen = ref(false)

function toggleMobileMenu() {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}
</script>

<template>
  <header
    class="border-b border-border z-50 transition-all duration-300" :class="[
      fixed ? 'sticky top-0' : 'relative',
      transparent ? 'bg-transparent' : 'bg-background/95 backdrop-blur',
    ]"
  >
    <div class="container mx-auto px-6">
      <div class="flex items-center h-16">
        <!-- 左侧 Logo 区域 -->
        <div class="flex-shrink-0">
          <slot name="logo">
            <a href="/" class="text-xl font-bold text-gray-900">
              Brand
            </a>
          </slot>
        </div>

        <!-- 中间导航区域 -->
        <div class="ml-8">
          <slot name="navigation" />
        </div>

        <!-- 右侧辅助区域 -->
        <div class="ml-auto">
          <slot name="actions" />
        </div>

        <!-- 移动端菜单按钮 -->
        <div class="md:hidden">
          <slot name="mobile-trigger" :toggle="toggleMobileMenu" :is-open="isMobileMenuOpen">
            <button
              class="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-gray-500"
              @click="toggleMobileMenu"
            >
              <svg
                class="h-6 w-6"
                stroke="currentColor"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  v-if="!isMobileMenuOpen"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
                <path
                  v-else
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </slot>
        </div>
      </div>
    </div>

    <!-- 移动端菜单 -->
    <div v-if="isMobileMenuOpen" class="md:hidden">
      <div class="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t border-gray-200">
        <slot name="mobile-menu" :toggle="toggleMobileMenu" :is-open="isMobileMenuOpen" />
      </div>
    </div>
  </header>
</template>
