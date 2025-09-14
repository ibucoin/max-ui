<script setup lang="ts">
import { computed } from 'vue'
import { cn } from '~/lib/utils'

export interface PanelItem {
  value: string
  label: string
  disabled?: boolean
}

export interface PanelProps {
  modelValue?: string
  items: PanelItem[]
  orientation?: 'horizontal' | 'vertical'
  variant?: 'default' | 'underline' | 'pills'
  class?: string
}

const props = withDefaults(defineProps<PanelProps>(), {
  modelValue: '',
  orientation: 'horizontal',
  variant: 'underline',
  class: '',
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  'change': [value: string]
}>()

const currentValue = computed({
  get: () => props.modelValue || props.items[0]?.value || '',
  set: (value: string) => {
    emit('update:modelValue', value)
    emit('change', value)
  },
})

function setActivePanel(value: string) {
  const item = props.items.find(item => item.value === value)
  if (item?.disabled)
    return

  currentValue.value = value
}

// 样式计算
const containerClasses = computed(() => {
  return cn(
    'border border-border rounded-lg overflow-hidden bg-background',
    props.orientation === 'vertical' ? 'flex' : '',
    props.class,
  )
})

const headerClasses = computed(() => {
  if (props.orientation === 'vertical') {
    return cn(
      'border-r border-border bg-muted/30 p-2',
      props.variant === 'underline' ? 'w-32' : 'w-40',
    )
  }

  return cn(
    'border-b border-border bg-muted/30',
    props.variant === 'underline' ? '' : 'p-1',
  )
})

const navClasses = computed(() => {
  if (props.orientation === 'vertical') {
    return cn(
      'flex flex-col space-y-1',
      props.variant === 'underline' ? 'space-y-0' : '',
    )
  }

  return cn(
    'flex',
    props.variant === 'underline' ? '' : 'space-x-1',
  )
})

function triggerClasses(item: PanelItem) {
  const isActive = currentValue.value === item.value
  const isDisabled = item.disabled

  if (props.variant === 'underline') {
    return cn(
      'px-4 py-2 text-sm font-medium border-b-2 transition-colors',
      isActive
        ? 'border-primary text-primary bg-background'
        : 'border-transparent text-muted-foreground hover:text-foreground',
      isDisabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer',
      props.orientation === 'vertical' ? 'w-full justify-start' : '',
    )
  }

  if (props.variant === 'pills') {
    return cn(
      'px-3 py-1.5 text-sm font-medium rounded-full transition-colors',
      isActive
        ? 'bg-primary text-primary-foreground'
        : 'text-muted-foreground hover:text-foreground hover:bg-muted/50',
      isDisabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer',
      props.orientation === 'vertical' ? 'w-full justify-start' : '',
    )
  }

  // default variant
  return cn(
    'px-3 py-2 text-sm font-medium rounded-md transition-colors',
    isActive
      ? 'bg-background text-foreground shadow-sm'
      : 'text-muted-foreground hover:text-foreground hover:bg-background/50',
    isDisabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer',
    props.orientation === 'vertical' ? 'w-full justify-start' : '',
  )
}

const contentClasses = computed(() => {
  return cn(
    'p-4',
    props.orientation === 'vertical' ? 'flex-1' : '',
  )
})
</script>

<template>
  <div :class="containerClasses">
    <!-- 面板头部 -->
    <div :class="headerClasses">
      <nav :class="navClasses" role="tablist">
        <button
          v-for="item in items"
          :key="item.value"
          :class="triggerClasses(item)"
          :disabled="item.disabled"
          :aria-selected="currentValue === item.value"
          :aria-disabled="item.disabled"
          :data-state="currentValue === item.value ? 'active' : 'inactive'"
          @click="setActivePanel(item.value)"
        >
          <!-- 自定义标签内容插槽 -->
          <slot
            name="trigger"
            :item="item"
            :is-active="currentValue === item.value"
            :is-disabled="item.disabled"
          >
            {{ item.label }}
          </slot>
        </button>
      </nav>
    </div>

    <!-- 面板内容 -->
    <div
      v-if="currentValue && $slots.default"
      role="tabpanel"
      data-state="active"
      :class="contentClasses"
    >
      <slot :active-panel="currentValue" />
    </div>
  </div>
</template>
