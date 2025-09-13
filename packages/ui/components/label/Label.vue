<script setup lang="ts">
import type { HTMLAttributes } from 'vue'

interface LabelProps {
  for?: string
  required?: boolean
  class?: HTMLAttributes['class']
}

const props = defineProps<LabelProps>()

// 直接定义类名，让UnoCSS更容易扫描
const baseClasses = 'text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70'

function getLabelClasses() {
  return baseClasses
}
</script>

<template>
  <label
    :for="for"
    :class="getLabelClasses()"
    v-bind="$attrs"
  >
    <slot />
    <span v-if="required" class="text-red-500 ml-1">*</span>
  </label>
</template>
