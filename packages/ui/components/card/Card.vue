<script setup lang="ts">
import { computed } from 'vue'
import { cn } from '~/lib/utils'

export interface CardProps {
  variant?: 'default' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  class?: string
}

const props = withDefaults(defineProps<CardProps>(), {
  variant: 'default',
  size: 'md',
  class: '',
})

const cardClasses = computed(() => {
  const baseClasses = 'rounded-lg border bg-card text-card-foreground shadow-sm'
  
  const variantClasses = {
    default: 'border-border',
    outline: 'border-border',
    ghost: 'border-transparent shadow-none',
  }
  
  const sizeClasses = {
    sm: 'p-3',
    md: 'p-6',
    lg: 'p-8',
  }
  
  return cn(
    baseClasses,
    variantClasses[props.variant],
    sizeClasses[props.size],
    props.class,
  )
})
</script>

<template>
  <div :class="cardClasses">
    <slot />
  </div>
</template>
