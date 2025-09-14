<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { useVModel } from '@vueuse/core'
import { ref, computed } from 'vue'
import { cn } from '~/lib/utils'

// 定义变体类型
interface InputProps {
  variant?: 'default' | 'error'
  size?: 'default' | 'sm' | 'lg'
  modelValue?: string | number
  defaultValue?: string | number
  class?: HTMLAttributes['class']
  placeholder?: string
  disabled?: boolean
  readonly?: boolean
  type?: string
  showPassword?: boolean
}

const props = withDefaults(defineProps<InputProps>(), {
  variant: 'default',
  size: 'default',
  type: 'text',
  showPassword: true,
})

const emits = defineEmits<{
  (e: 'update:modelValue', payload: string | number): void
}>()

const modelValue = useVModel(props, 'modelValue', emits, {
  passive: true,
  defaultValue: props.defaultValue,
})

// 密码显示状态
const isPasswordVisible = ref(false)

// 计算实际的input type
const actualType = computed(() => {
  if (props.type === 'password' && props.showPassword) {
    return isPasswordVisible.value ? 'text' : 'password'
  }
  return props.type
})

// 是否显示密码切换按钮
const showPasswordToggle = computed(() => {
  return props.type === 'password' && props.showPassword
})

// 切换密码显示状态
function togglePasswordVisibility() {
  isPasswordVisible.value = !isPasswordVisible.value
}

// 解构props以确保安全访问
const { variant = 'default', size = 'default' } = props

// 直接定义类名映射，让UnoCSS更容易扫描
const baseClasses = 'flex w-full rounded-md border bg-background text-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50'

const variantClasses = {
  default: 'border-border focus:border-primary',
  error: 'border-destructive focus:border-destructive',
}

const sizeClasses = {
  default: 'h-9 px-3 py-1',
  sm: 'h-8 px-2 py-1 text-xs',
  lg: 'h-10 px-4 py-2',
}

// 简单的类名组合函数
function getInputClasses() {
  const paddingRight = showPasswordToggle.value ? 'pr-10' : ''
  return cn(
    baseClasses,
    variantClasses[variant],
    sizeClasses[size],
    paddingRight,
    props.class,
  )
}

// 容器类名
function getContainerClasses() {
  return 'relative'
}
</script>

<template>
  <div :class="getContainerClasses()">
    <input
      v-model="modelValue"
      :type="actualType"
      :placeholder="placeholder"
      :disabled="disabled"
      :readonly="readonly"
      :class="getInputClasses()"
      v-bind="$attrs"
    >

    <!-- 密码显示/隐藏切换按钮 -->
    <button
      v-if="showPasswordToggle"
      type="button"
      class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none"
      @click="togglePasswordVisibility"
    >
      <!-- 眼睛图标 - 显示密码 -->
      <svg
        v-if="!isPasswordVisible"
        class="h-4 w-4"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
        />
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
        />
      </svg>

      <!-- 眼睛斜杠图标 - 隐藏密码 -->
      <svg
        v-else
        class="h-4 w-4"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21"
        />
      </svg>
    </button>
  </div>
</template>
