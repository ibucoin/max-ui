<script setup lang="ts">
import { useVModel } from '@vueuse/core'
import { computed, nextTick, onUnmounted, ref, watch } from 'vue'

interface DialogProps {
  modelValue?: boolean
  title?: string
  description?: string
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full' | 'fullscreen'
  variant?: 'default' | 'destructive' | 'warning'
  showCloseButton?: boolean
  closeOnOverlayClick?: boolean
  closeOnEscape?: boolean
  persistent?: boolean
  class?: string
  custom?: boolean  // 自定义模式，移除所有默认样式
}

const props = withDefaults(defineProps<DialogProps>(), {
  modelValue: false,
  size: 'md',
  variant: 'default',
  showCloseButton: true,
  closeOnOverlayClick: true,
  closeOnEscape: true,
  persistent: false,
  custom: false,
})

const emits = defineEmits<{
  'update:modelValue': [value: boolean]
  'open': []
  'close': []
}>()

const open = useVModel(props, 'modelValue', emits)

const dialogRef = ref<HTMLElement>()
const contentRef = ref<HTMLElement>()
const previousActiveElement = ref<Element | null>(null)

// 样式计算
const overlayClasses = 'fixed inset-0 z-50 bg-black/80 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 transition-all duration-300'

const contentClasses = computed(() => {
  // 自定义模式，只保留基本的定位和动画
  if (props.custom) {
    return `fixed left-[50%] top-[50%] z-[51] translate-x-[-50%] translate-y-[-50%] duration-300 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] transition-all ${props.class || ''}`
  }

  // 全屏模式有不同的定位和样式
  const isFullscreen = props.size === 'fullscreen'

  const baseClasses = isFullscreen
    ? 'fixed inset-0 z-[51] grid gap-4 bg-background p-6 duration-300 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 transition-all'
    : 'fixed left-[50%] top-[50%] z-[51] grid translate-x-[-50%] translate-y-[-50%] gap-4 border border-border bg-background p-6 shadow-lg duration-300 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] rounded-lg transition-all'

  const sizeClasses = {
    sm: 'w-full max-w-sm',
    md: 'w-full max-w-md',
    lg: 'w-full max-w-lg',
    xl: 'w-full max-w-xl',
    full: 'w-[95vw] max-w-[95vw] max-h-[95vh]',
    fullscreen: 'w-screen h-screen max-w-none max-h-none rounded-none',
  }

  const variantClasses = {
    default: '',
    destructive: 'border-destructive/50',
    warning: 'border-yellow-500/50',
  }

  return `${baseClasses} ${sizeClasses[props.size]} ${variantClasses[props.variant]} ${props.class || ''}`
})

// 键盘事件处理
function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && props.closeOnEscape && !props.persistent) {
    closeDialog()
  }
}

// 遮罩层点击处理
function handleOverlayClick(event: MouseEvent) {
  if (event.target === event.currentTarget && props.closeOnOverlayClick && !props.persistent) {
    closeDialog()
  }
}

// 关闭对话框
function closeDialog() {
  open.value = false
}

// 焦点管理
function trapFocus(event: KeyboardEvent) {
  if (!contentRef.value || event.key !== 'Tab')
    return

  const focusableElements = contentRef.value.querySelectorAll(
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
  )

  const firstElement = focusableElements[0] as HTMLElement
  const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement

  if (event.shiftKey) {
    if (document.activeElement === firstElement) {
      event.preventDefault()
      lastElement?.focus()
    }
  }
  else {
    if (document.activeElement === lastElement) {
      event.preventDefault()
      firstElement?.focus()
    }
  }
}

// 监听开关状态
watch(open, async (isOpen) => {
  if (isOpen) {
    previousActiveElement.value = document.activeElement
    emits('open')
    await nextTick()

    // 聚焦到对话框内的第一个可聚焦元素
    const firstFocusable = contentRef.value?.querySelector(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
    ) as HTMLElement
    firstFocusable?.focus()

    document.addEventListener('keydown', handleKeydown)
    document.addEventListener('keydown', trapFocus)
    document.body.style.overflow = 'hidden'
  }
  else {
    emits('close')

    // 延迟移除事件监听器，确保动画完成
    setTimeout(() => {
      document.removeEventListener('keydown', handleKeydown)
      document.removeEventListener('keydown', trapFocus)

      // 检查是否还有其他对话框打开，如果没有则恢复页面滚动
      const otherDialogs = document.querySelectorAll('[role="dialog"]')
      if (otherDialogs.length <= 1) {
        document.body.style.overflow = ''
      }

      // 恢复之前的焦点
      if (previousActiveElement.value instanceof HTMLElement) {
        previousActiveElement.value.focus()
      }
    }, 300) // 与CSS动画时间匹配
  }
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleKeydown)
  document.removeEventListener('keydown', trapFocus)
  document.body.style.overflow = ''
})
</script>

<template>
  <!-- 触发器插槽 -->
  <slot name="trigger" :open="() => { open = true }" />

  <!-- 对话框 -->
  <ClientOnly>
    <Teleport to="body">
      <div v-if="open" ref="dialogRef" class="fixed inset-0 z-50">
        <!-- 遮罩层 -->
        <div
          :class="overlayClasses"
          :data-state="open ? 'open' : 'closed'"
          @click="handleOverlayClick"
        />

        <!-- 内容容器 -->
        <div
          ref="contentRef"
          :class="contentClasses"
          :data-state="open ? 'open' : 'closed'"
          role="dialog"
          aria-modal="true"
          :aria-labelledby="title ? 'dialog-title' : undefined"
          :aria-describedby="description ? 'dialog-description' : undefined"
        >
          <!-- 自定义模式：只渲染插槽内容 -->
          <template v-if="custom">
            <slot :close="closeDialog" />
          </template>

          <!-- 默认模式：标准布局 -->
          <template v-else>
            <!-- 关闭按钮 -->
            <button
              v-if="showCloseButton"
              class="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none"
              aria-label="关闭"
              @click="closeDialog"
            >
              <svg
                class="h-4 w-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <!-- 自定义头部或默认头部 -->
            <slot name="header">
              <div v-if="title || description" class="flex flex-col space-y-1.5 text-center sm:text-left">
                <h2
                  v-if="title"
                  id="dialog-title"
                  class="text-lg font-semibold leading-none tracking-tight"
                  :class="{
                    'text-destructive': variant === 'destructive',
                    'text-yellow-600': variant === 'warning',
                  }"
                >
                  {{ title }}
                </h2>
                <p
                  v-if="description"
                  id="dialog-description"
                  class="text-sm text-muted-foreground"
                >
                  {{ description }}
                </p>
              </div>
            </slot>

            <!-- 主内容 -->
            <div class="flex-1">
              <slot :close="closeDialog" />
            </div>

            <!-- 底部插槽 -->
            <slot name="footer" :close="closeDialog" />
          </template>
        </div>
      </div>
    </Teleport>
  </ClientOnly>
</template>
