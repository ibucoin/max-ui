<script setup lang="ts">
interface DialogFooterProps {
  class?: string
  justify?: 'start' | 'center' | 'end' | 'between'
}

const props = withDefaults(defineProps<DialogFooterProps>(), {
  justify: 'end'
})

// 简单的类名组合函数
function getFooterClasses() {
  const baseClasses = 'flex flex-col-reverse sm:flex-row sm:space-x-2'
  
  const justifyClasses = {
    start: 'sm:justify-start',
    center: 'sm:justify-center', 
    end: 'sm:justify-end',
    between: 'sm:justify-between'
  }

  return `${baseClasses} ${justifyClasses[props.justify]} ${props.class || ''}`
}
</script>

<template>
  <div :class="getFooterClasses()">
    <slot />
  </div>
</template>
