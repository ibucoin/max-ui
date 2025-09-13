<script setup lang="ts">
import { computed, ref } from 'vue'
import Button from '@/components/ui/button/Button.vue'
import Dialog from '@/components/ui/dialog/Dialog.vue'

export interface AlertDialogProps {
  modelValue?: boolean
  variant?: 'default' | 'destructive'
  title?: string
  description?: string
  cancelText?: string
  actionText?: string
  showCancel?: boolean
  onCancel?: () => void | Promise<void>
  onAction?: () => void | Promise<void>
}

const props = withDefaults(defineProps<AlertDialogProps>(), {
  modelValue: false,
  variant: 'default',
  title: '',
  description: '',
  cancelText: '取消',
  actionText: '确定',
  showCancel: true,
})

const emits = defineEmits<{
  'update:modelValue': [value: boolean]
  'cancel': []
  'action': []
}>()

// 内部状态
const open = computed({
  get: () => props.modelValue,
  set: value => emits('update:modelValue', value),
})

// 处理按钮点击
async function handleAction() {
  if (props.onAction) {
    await props.onAction()
  }
  emits('action')
  open.value = false
}

async function handleCancel() {
  if (props.onCancel) {
    await props.onCancel()
  }
  emits('cancel')
  open.value = false
}
</script>

<template>
  <Dialog
    v-model="open"
    :title="title"
    :description="description"
    :variant="variant"
    size="sm"
    :close-on-overlay-click="false"
    :close-on-escape="false"
    :show-close-button="false"
    persistent
  >
    <!-- 触发器插槽 -->
    <template #trigger="{ open: openDialog }">
      <slot name="trigger" :open="openDialog" />
    </template>

    <!-- 主内容插槽 -->
    <slot>
      <div v-if="!title && !description" class="text-sm">
        <slot name="content" />
      </div>
    </slot>

    <!-- 操作按钮 -->
    <template #footer>
      <div class="flex justify-end space-x-2">
        <Button
          v-if="showCancel"
          variant="outline"
          @click="handleCancel"
        >
          {{ cancelText }}
        </Button>
        <Button
          :variant="variant === 'destructive' ? 'destructive' : 'default'"
          @click="handleAction"
        >
          {{ actionText }}
        </Button>
      </div>
    </template>
  </Dialog>
</template>
