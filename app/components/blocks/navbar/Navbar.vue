<script setup lang="ts">
import { ref } from 'vue'
import Button from '@/components/ui/button/Button.vue'

export interface NavbarProps {
  // 品牌名称
  brand?: string
  // 导航链接
  links?: Array<{
    label: string
    href: string
    active?: boolean
  }>
  // 是否显示登录按钮
  showAuth?: boolean
  // 是否固定在顶部
  fixed?: boolean
  // 背景透明
  transparent?: boolean
}

const props = withDefaults(defineProps<NavbarProps>(), {
  brand: 'Brand',
  links: () => [
    { label: '首页', href: '/', active: true },
    { label: '产品', href: '/products' },
    { label: '关于', href: '/about' },
    { label: '联系', href: '/contact' },
  ],
  showAuth: true,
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
  <nav
    class="w-full z-50 transition-all duration-300" :class="[
      fixed ? 'fixed top-0 left-0' : 'relative',
      transparent ? 'bg-transparent' : 'bg-white border-b border-gray-200',
    ]"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-16">
        <!-- 品牌Logo -->
        <div class="flex-shrink-0">
          <a :href="links[0]?.href || '/'" class="text-xl font-bold text-gray-900">
            {{ brand }}
          </a>
        </div>

        <!-- 桌面端导航链接 -->
        <div class="hidden md:block">
          <div class="ml-10 flex items-baseline space-x-4">
            <a
              v-for="link in links"
              :key="link.label"
              :href="link.href"
              class="px-3 py-2 rounded-md text-sm font-medium transition-colors" :class="[
                link.active
                  ? 'bg-gray-900 text-white'
                  : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900',
              ]"
            >
              {{ link.label }}
            </a>
          </div>
        </div>

        <!-- 桌面端认证按钮 -->
        <div v-if="showAuth" class="hidden md:block">
          <div class="ml-4 flex items-center md:ml-6 space-x-3">
            <Button variant="ghost" size="sm">
              登录
            </Button>
            <Button size="sm">
              注册
            </Button>
          </div>
        </div>

        <!-- 移动端菜单按钮 -->
        <div class="md:hidden">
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
        </div>
      </div>
    </div>

    <!-- 移动端菜单 -->
    <div v-if="isMobileMenuOpen" class="md:hidden">
      <div class="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t border-gray-200">
        <a
          v-for="link in links"
          :key="link.label"
          :href="link.href"
          class="block px-3 py-2 rounded-md text-base font-medium transition-colors" :class="[
            link.active
              ? 'bg-gray-900 text-white'
              : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900',
          ]"
        >
          {{ link.label }}
        </a>

        <!-- 移动端认证按钮 -->
        <div v-if="showAuth" class="pt-4 pb-3 border-t border-gray-200">
          <div class="flex items-center px-3 space-x-3">
            <Button variant="ghost" size="sm" class="flex-1">
              登录
            </Button>
            <Button size="sm" class="flex-1">
              注册
            </Button>
          </div>
        </div>
      </div>
    </div>
  </nav>
</template>
