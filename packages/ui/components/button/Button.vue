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

// 直接在模板中使用静态类名，确保 UnoCSS 能扫描到
// 这些类名会被 UnoCSS 正确识别和生成
</script>

<template>
  <component
    :is="as"
    class="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2" :class="[
      // 基础样式
      {
        'bg-primary text-primary-foreground shadow-sm hover:bg-primary/90 rounded-md border border-primary': variant === 'default',
        'bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90 rounded-md border border-destructive': variant === 'destructive',
        'border border-border bg-background shadow-sm hover:bg-secondary hover:text-secondary-foreground rounded-md': variant === 'outline',
        'bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80 rounded-md border border-secondary': variant === 'secondary',
        'hover:bg-secondary hover:text-secondary-foreground rounded-md': variant === 'ghost',
        'text-primary underline-offset-4 hover:underline': variant === 'link',
      },
      // 尺寸样式
      {
        'h-9 px-4 py-2': size === 'default' && variant !== 'link',
        'h-8 px-3': size === 'sm' && variant !== 'link',
        'h-10 px-6': size === 'lg' && variant !== 'link',
        'h-9 w-9': size === 'icon' && variant !== 'link',
      },
    ]"
    v-bind="$attrs"
  >
    <slot />
  </component>
</template>

<style scoped>
/* 使用 CSS 变量确保样式生效，但不使用 !important */
.bg-primary {
  background-color: hsl(var(--primary));
}

.text-primary-foreground {
  color: hsl(var(--primary-foreground));
}

.hover\:bg-primary\/90:hover {
  background-color: hsl(var(--primary) / 0.9);
}

.bg-secondary {
  background-color: hsl(var(--secondary));
}

.text-secondary-foreground {
  color: hsl(var(--secondary-foreground));
}

.hover\:bg-secondary\/80:hover {
  background-color: hsl(var(--secondary) / 0.8);
}

.bg-destructive {
  background-color: hsl(var(--destructive));
}

.text-destructive-foreground {
  color: hsl(var(--destructive-foreground));
}

.hover\:bg-destructive\/90:hover {
  background-color: hsl(var(--destructive) / 0.9);
}
</style>
