<script setup lang="ts">
import { inject, computed } from 'vue'
import { cn } from '~/lib/utils'

export interface SelectItemProps {
  value: string
  disabled?: boolean
  class?: string
}

const props = withDefaults(defineProps<SelectItemProps>(), {
  disabled: false,
})

// 从父组件获取上下文
const selectContext = inject<{
  selectOption: (option: { value: string; label: string; disabled?: boolean }) => void
  currentValue: any
  isOpen: any
}>('selectContext')

const isSelected = computed(() => {
  return selectContext?.currentValue?.value === props.value
})

function handleClick() {
  if (props.disabled || !selectContext) return
  
  // 获取插槽内容作为 label
  const label = props.value // 默认使用 value 作为 label，实际会被插槽内容覆盖显示
  
  selectContext.selectOption({
    value: props.value,
    label,
    disabled: props.disabled,
  })
}
</script>

<template>
  <button
    type="button"
    :disabled="disabled"
    :class="cn(
      'relative flex w-full cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors',
      'hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground',
      'disabled:pointer-events-none disabled:opacity-50',
      isSelected && 'bg-accent text-accent-foreground',
      props.class,
    )"
    @click="handleClick"
  >
    <slot />
    
    <!-- 选中标记 -->
    <svg
      v-if="isSelected"
      class="ml-auto h-4 w-4"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
    </svg>
  </button>
</template>
