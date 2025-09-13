<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { cn } from '@/lib/utils'

export interface TabItem {
  value: string
  label: string
  disabled?: boolean
}

export interface TabsProps {
  modelValue?: string
  defaultValue?: string
  tabs: TabItem[]
  orientation?: 'horizontal' | 'vertical'
  variant?: 'default' | 'underline'
  onTabChange?: (tabValue: string) => Promise<void> | void
  loading?: boolean
  scrollable?: boolean
  class?: string
}

const props = withDefaults(defineProps<TabsProps>(), {
  orientation: 'horizontal',
  variant: 'default',
  loading: false,
  scrollable: undefined, // undefined 表示自动检测
})

const emits = defineEmits<{
  'update:modelValue': [value: string]
  'change': [value: string]
}>()

const activeTab = ref(props.defaultValue || props.modelValue || props.tabs[0]?.value || '')
const isMobile = ref(false)
const shouldScroll = ref(false)

// 检测是否为移动端
function checkMobile() {
  isMobile.value = window.innerWidth < 768 // 768px 为移动端断点
}

// 检测是否需要滚动
function checkScrollable() {
  if (props.scrollable !== undefined) {
    shouldScroll.value = props.scrollable
    return
  }

  // 自动检测：移动端或标签数量超过 4 个时启用滚动
  shouldScroll.value = isMobile.value || props.tabs.length > 4
}

onMounted(() => {
  checkMobile()
  checkScrollable()
  window.addEventListener('resize', checkMobile)
  window.addEventListener('resize', checkScrollable)
})

onUnmounted(() => {
  window.removeEventListener('resize', checkMobile)
  window.removeEventListener('resize', checkScrollable)
})

const currentValue = computed({
  get: () => props.modelValue !== undefined ? props.modelValue : activeTab.value,
  set: (value: string) => {
    activeTab.value = value
    emits('update:modelValue', value)
    emits('change', value)
  },
})

async function setActiveTab(value: string) {
  if (props.loading)
    return // 如果正在加载，阻止切换

  // 先切换标签
  currentValue.value = value
  emits('update:modelValue', value)
  emits('change', value)

  // 然后触发回调函数
  if (props.onTabChange) {
    await props.onTabChange(value)
  }
}

const tabsClasses = computed(() => {
  return cn(
    'w-full',
    props.orientation === 'vertical' ? 'flex' : '',
    props.class,
  )
})

const listClasses = computed(() => {
  if (props.variant === 'underline') {
    return cn(
      'inline-flex items-center text-muted-foreground border-b border-border',
      props.orientation === 'vertical'
        ? 'flex-col h-auto w-auto'
        : 'h-10 w-full',
      shouldScroll.value && props.orientation === 'horizontal'
        ? 'overflow-x-auto scrollbar-hide'
        : 'justify-center',
    )
  }

  return cn(
    'inline-flex items-center rounded-md bg-muted p-1 text-muted-foreground shadow-sm',
    props.orientation === 'vertical'
      ? 'flex-col h-auto w-auto'
      : 'h-10 w-full',
    shouldScroll.value && props.orientation === 'horizontal'
      ? 'overflow-x-auto scrollbar-hide'
      : 'justify-center',
  )
})

function triggerClasses(tab: TabItem) {
  const isActive = currentValue.value === tab.value
  const isDisabled = tab.disabled || props.loading

  if (props.variant === 'underline') {
    return cn(
      'inline-flex items-center justify-center whitespace-nowrap px-3 py-1.5 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border-b-2 border-transparent',
      isActive
        ? 'text-foreground border-b-primary'
        : 'hover:text-foreground hover:border-b-muted-foreground',
      isDisabled ? 'cursor-not-allowed' : 'cursor-pointer',
      props.orientation === 'vertical'
        ? 'w-full justify-start'
        : shouldScroll.value ? 'flex-shrink-0' : 'flex-1',
    )
  }

  return cn(
    'inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm',
    isActive
      ? 'bg-background text-foreground shadow-sm'
      : 'hover:bg-background/50 hover:text-foreground',
    isDisabled ? 'cursor-not-allowed' : 'cursor-pointer',
    props.orientation === 'vertical'
      ? 'w-full justify-start'
      : shouldScroll.value ? 'flex-shrink-0' : 'flex-1',
  )
}

const contentClasses = computed(() => {
  return cn(
    'mt-2',
    props.orientation === 'vertical' ? 'ml-2' : '',
  )
})
</script>

<template>
  <div :class="tabsClasses">
    <!-- 标签列表 -->
    <div :class="listClasses" role="tablist">
      <button
        v-for="tab in tabs"
        :key="tab.value"
        type="button"
        role="tab"
        :aria-selected="currentValue === tab.value"
        :aria-disabled="tab.disabled || loading"
        :data-state="currentValue === tab.value ? 'active' : 'inactive'"
        :disabled="tab.disabled || loading"
        :class="triggerClasses(tab)"
        @click="!tab.disabled && !loading && setActiveTab(tab.value)"
      >
        <!-- 自定义标签内容插槽 -->
        <slot
          name="tab"
          :tab="tab"
          :is-active="currentValue === tab.value"
          :is-disabled="tab.disabled || loading"
        >
          {{ tab.label }}
        </slot>
      </button>
    </div>

    <!-- 内容区域 - 可选 -->
    <div
      v-if="currentValue && $slots.default"
      role="tabpanel"
      data-state="active"
      :class="contentClasses"
    >
      <slot :active-tab="currentValue" />
    </div>
  </div>
</template>
