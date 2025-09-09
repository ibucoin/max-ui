<script setup lang="ts">
// 定义变体类型
interface ButtonProps {
  variant?: 'default' | 'secondary' | 'outline' | 'ghost' | 'link' | 'destructive'
  size?: 'default' | 'sm' | 'lg' | 'icon'
  as?: string
}

const props = withDefaults(defineProps<ButtonProps>(), {
  variant: 'default',
  size: 'default',
  as: 'button',
})

// 解构props以确保安全访问
const { variant = 'default', size = 'default', as = 'button' } = props

// 借鉴 shadcn-vue 的完整样式定义
const baseClasses = 'inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2'

const variantClasses = {
  default: 'bg-primary text-primary-foreground shadow-sm hover:bg-primary/90 rounded-md',
  destructive: 'bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90 rounded-md',
  outline: 'border border-border bg-background shadow-sm hover:bg-secondary hover:text-secondary-foreground rounded-md',
  secondary: 'bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80 rounded-md',
  ghost: 'hover:bg-secondary hover:text-secondary-foreground rounded-md',
  link: 'text-primary underline-offset-4 hover:underline',
}

const sizeClasses = {
  default: 'h-9 px-4 py-2',
  sm: 'h-8 px-3',
  lg: 'h-10 px-6',
  icon: 'h-9 w-9',
}

// 简单的类名组合函数
function getButtonClasses() {
  // link 变体不使用尺寸样式
  if (variant === 'link') {
    return `${baseClasses} ${variantClasses[variant]}`
  }
  return `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]}`
}
</script>

<template>
  <component
    :is="as"
    :class="getButtonClasses()"
    v-bind="$attrs"
  >
    <slot />
  </component>
</template>
