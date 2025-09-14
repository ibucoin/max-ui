<script setup lang="ts">
import { computed } from 'vue'
import { cn } from '~/lib/utils'

export interface FieldErrorProps {
  // 错误信息 - 可以是字符串或任何类型
  error?: any
  // 自定义类名
  class?: string
}

const props = withDefaults(defineProps<FieldErrorProps>(), {
  class: '',
})

const errorClasses = computed(() => {
  return cn(
    'text-sm text-destructive mt-1',
    props.class,
  )
})
</script>

<template>
  <p v-if="error" :class="errorClasses">
    {{ typeof error === 'string' ? error : error.message || String(error) }}
  </p>
</template>
