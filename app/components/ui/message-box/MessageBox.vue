<script setup lang="ts">
import { computed, ref } from 'vue'
import Button from '@/components/ui/button/Button.vue'
import Dialog from '@/components/ui/dialog/Dialog.vue'

export interface MessageBoxProps {
  modelValue?: boolean
  type?: 'alert' | 'confirm'
  messageType?: 'info' | 'success' | 'warning' | 'error'
  title?: string
  message?: string
  showCancelButton?: boolean
  showConfirmButton?: boolean
  confirmButtonText?: string
  cancelButtonText?: string
  beforeClose?: (action: string, done: () => void) => void
  persistent?: boolean
}

const props = withDefaults(defineProps<MessageBoxProps>(), {
  modelValue: false,
  type: 'alert',
  messageType: 'info',
  title: '提示',
  message: '',
  showCancelButton: false,
  showConfirmButton: true,
  confirmButtonText: '确定',
  cancelButtonText: '取消',
  persistent: true,
})

const emits = defineEmits<{
  'update:modelValue': [value: boolean]
  'confirm': []
  'cancel': []
  'close': [action: string]
}>()

// 内部状态
const open = computed({
  get: () => props.modelValue,
  set: value => emits('update:modelValue', value),
})

// 图标类名映射（使用 UnoCSS lucide 图标）
const iconClassMap = {
  info: 'i-lucide-info',
  success: 'i-lucide-check-circle',
  warning: 'i-lucide-alert-triangle',
  error: 'i-lucide-x-circle',
}

// 图标颜色映射
const iconColorMap = {
  info: 'text-blue-500',
  success: 'text-green-500',
  warning: 'text-yellow-500',
  error: 'text-red-500',
}

// 计算显示的按钮
const showCancel = computed(() => {
  if (props.type === 'confirm') {
    return props.showCancelButton !== false
  }
  return props.showCancelButton
})

const showConfirm = computed(() => props.showConfirmButton)

// 处理按钮点击
function handleConfirm() {
  const action = 'confirm'

  if (props.beforeClose) {
    props.beforeClose(action, () => {
      emits('confirm')
      emits('close', action)
      open.value = false
    })
  }
  else {
    emits('confirm')
    emits('close', action)
    open.value = false
  }
}

function handleCancel() {
  const action = 'cancel'

  if (props.beforeClose) {
    props.beforeClose(action, () => {
      emits('cancel')
      emits('close', action)
      open.value = false
    })
  }
  else {
    emits('cancel')
    emits('close', action)
    open.value = false
  }
}

function handleClose() {
  if (!props.persistent && showCancel.value) {
    handleCancel()
  }
}
</script>

<template>
  <Dialog
    v-model="open"
    :title="title"
    size="sm"
    :close-on-overlay-click="!persistent"
    :close-on-escape="!persistent"
    :show-close-button="!persistent"
    :persistent="persistent"
    @close="handleClose"
  >
    <div class="flex items-start space-x-4">
      <!-- 图标 -->
      <div class="flex-shrink-0">
        <div
          class="w-6 h-6"
          :class="[iconClassMap[messageType], iconColorMap[messageType]]"
        />
      </div>

      <!-- 内容 -->
      <div class="flex-1 min-w-0">
        <div class="text-sm text-foreground">
          {{ message }}
        </div>
      </div>
    </div>

    <template #footer>
      <div class="flex justify-end space-x-2">
        <Button
          v-if="showCancel"
          variant="secondary"
          @click="handleCancel"
        >
          {{ cancelButtonText }}
        </Button>
        <Button
          v-if="showConfirm"
          :variant="messageType === 'error' ? 'destructive' : 'default'"
          @click="handleConfirm"
        >
          {{ confirmButtonText }}
        </Button>
      </div>
    </template>
  </Dialog>
</template>
