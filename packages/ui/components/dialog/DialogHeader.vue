<script setup lang="ts">
interface DialogHeaderProps {
  class?: string
}

const props = withDefaults(defineProps<DialogHeaderProps>(), {})

// 简单的类名组合函数
function getHeaderClasses() {
  return `flex flex-col space-y-1.5 text-center sm:text-left ${props.class || ''}`
}
</script>

<template>
  <div :class="getHeaderClasses()">
    <slot />
  </div>
</template>
