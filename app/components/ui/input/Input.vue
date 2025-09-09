<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { useVModel } from '@vueuse/core'
import { cn } from '@/lib/utils'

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
}

const props = withDefaults(defineProps<InputProps>(), {
  variant: 'default',
  size: 'default',
  type: 'text',
})

const emits = defineEmits<{
  (e: 'update:modelValue', payload: string | number): void
}>()

const modelValue = useVModel(props, 'modelValue', emits, {
  passive: true,
  defaultValue: props.defaultValue,
})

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
  return cn(
    baseClasses,
    variantClasses[variant],
    sizeClasses[size],
    props.class,
  )
}
</script>

<template>
  <input
    v-model="modelValue"
    :type="type"
    :placeholder="placeholder"
    :disabled="disabled"
    :readonly="readonly"
    :class="getInputClasses()"
    v-bind="$attrs"
  >
</template>
