<script setup lang="ts">
import Button from '~/components/ui/button/Button.vue'

export interface HeroSectionProps {
  // 主标题
  title?: string
  // 副标题
  subtitle?: string
  // 描述文本
  description?: string
  // 主要按钮文本
  primaryButtonText?: string
  // 次要按钮文本
  secondaryButtonText?: string
  // 背景图片
  backgroundImage?: string
  // 背景颜色
  backgroundColor?: string
  // 文本对齐方式
  textAlign?: 'left' | 'center' | 'right'
  // 是否显示背景装饰
  showDecoration?: boolean
}

const props = withDefaults(defineProps<HeroSectionProps>(), {
  title: '构建现代化的应用程序',
  subtitle: '快速、可靠、易用',
  description: '使用我们的组件库，快速构建美观且功能强大的用户界面。支持现代化的设计系统，让开发变得更加高效。',
  primaryButtonText: '开始使用',
  secondaryButtonText: '了解更多',
  backgroundColor: 'bg-gradient-to-r from-blue-600 to-purple-600',
  textAlign: 'center',
  showDecoration: true,
})

const emit = defineEmits<{
  primaryClick: []
  secondaryClick: []
}>()
</script>

<template>
  <section 
    :class="[
      'relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden',
      backgroundColor
    ]"
    :style="backgroundImage ? { backgroundImage: `url(${backgroundImage})` } : {}"
  >
    <!-- 背景装饰 -->
    <div v-if="showDecoration" class="absolute inset-0">
      <div class="absolute top-0 left-0 w-72 h-72 bg-white opacity-10 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
      <div class="absolute bottom-0 right-0 w-96 h-96 bg-white opacity-5 rounded-full translate-x-1/2 translate-y-1/2"></div>
    </div>

    <div class="relative max-w-7xl mx-auto">
      <div 
        :class="[
          'max-w-4xl',
          textAlign === 'center' ? 'mx-auto text-center' : '',
          textAlign === 'right' ? 'ml-auto text-right' : '',
          textAlign === 'left' ? 'text-left' : ''
        ]"
      >
        <!-- 副标题 -->
        <p v-if="subtitle" class="text-sm font-semibold text-white/80 uppercase tracking-wide mb-4">
          {{ subtitle }}
        </p>

        <!-- 主标题 -->
        <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
          {{ title }}
        </h1>

        <!-- 描述 -->
        <p class="text-lg sm:text-xl text-white/90 mb-8 leading-relaxed max-w-2xl">
          {{ description }}
        </p>

        <!-- 按钮组 -->
        <div 
          :class="[
            'flex flex-col sm:flex-row gap-4',
            textAlign === 'center' ? 'justify-center' : '',
            textAlign === 'right' ? 'justify-end' : '',
            textAlign === 'left' ? 'justify-start' : ''
          ]"
        >
          <Button 
            size="lg" 
            class="bg-white text-gray-900 hover:bg-gray-100"
            @click="emit('primaryClick')"
          >
            {{ primaryButtonText }}
          </Button>
          
          <Button 
            variant="outline" 
            size="lg"
            class="border-white text-white hover:bg-white hover:text-gray-900"
            @click="emit('secondaryClick')"
          >
            {{ secondaryButtonText }}
          </Button>
        </div>
      </div>
    </div>
  </section>
</template>
