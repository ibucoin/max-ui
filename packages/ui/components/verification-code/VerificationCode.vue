<script setup lang="ts">
import { useVModel } from '@vueuse/core'
import { computed, onUnmounted, ref, watch } from 'vue'
import Button from '@/components/ui/button/Button.vue'
import Input from '@/components/ui/input/Input.vue'
import { cn } from '@/lib/utils'

export interface VerificationCodeProps {
  // 验证码值
  modelValue?: string
  // 验证码类型
  type?: 'sms' | 'email' | 'custom'
  // 目标（手机号或邮箱）
  target?: string
  // 目标字段的验证错误
  targetErrors?: string[]
  // 验证码长度
  length?: number
  // 倒计时时间（秒）
  countdown?: number
  // 是否禁用
  disabled?: boolean
  // 是否只读
  readonly?: boolean
  // 占位符
  placeholder?: string
  // 发送按钮文本
  sendText?: string
  // 重新发送文本
  resendText?: string
  // 倒计时文本模板
  countdownText?: string
  // 输入框变体
  variant?: 'default' | 'error'
  // 输入框尺寸
  size?: 'default' | 'sm' | 'lg'
  // 自定义类名
  class?: string
  // 是否自动发送（用于测试）
  autoSend?: boolean
}

export interface VerificationCodeEmits {
  (e: 'update:modelValue', value: string): void
  (e: 'send', target: string, type: string): Promise<boolean> | boolean
  (e: 'verify', code: string): Promise<boolean> | boolean
  (e: 'countdown-end'): void
  (e: 'countdown-tick', remaining: number): void
}

const props = withDefaults(defineProps<VerificationCodeProps>(), {
  type: 'sms',
  targetErrors: () => [],
  length: 6,
  countdown: 60,
  disabled: false,
  readonly: false,
  placeholder: '请输入验证码',
  sendText: '发送验证码',
  resendText: '重新发送',
  countdownText: '{{time}}秒后重发',
  variant: 'default',
  size: 'default',
  autoSend: false,
})

const emit = defineEmits<VerificationCodeEmits>()

// 双向绑定
const code = useVModel(props, 'modelValue', emit, {
  defaultValue: '',
})

// 状态管理
const isSending = ref(false)
const isCountingDown = ref(false)
const remainingTime = ref(0)
const hasSent = ref(false)

let countdownTimer: NodeJS.Timeout | null = null

// 计算属性
const targetValid = computed(() => {
  return !!props.target && (!props.targetErrors || props.targetErrors.length === 0)
})

const canSend = computed(() => {
  return !props.disabled && !isSending.value && !isCountingDown.value && targetValid.value
})

const buttonText = computed(() => {
  if (isSending.value) {
    return '发送中...'
  }
  if (isCountingDown.value) {
    return props.countdownText.replace('{{time}}', remainingTime.value.toString())
  }
  return hasSent.value ? props.resendText : props.sendText
})

const buttonVariant = computed(() => {
  if (isCountingDown.value) {
    return 'outline'
  }
  return 'default'
})

// 验证码格式化（只允许数字）
function formatCode(value: string): string {
  const cleaned = value.replace(/\D/g, '')
  return cleaned.slice(0, props.length)
}

// 处理输入变化
function handleCodeChange(value: string) {
  const formatted = formatCode(value)
  code.value = formatted

  // 移除自动验证，验证码验证应该在表单提交时进行
  // 如果需要实时验证，可以手动调用 @verify 事件
}

// 发送验证码
async function handleSend() {
  if (!canSend.value || !props.target) {
    return
  }

  isSending.value = true

  try {
    const result = await emit('send', props.target, props.type)

    if (result !== false) {
      hasSent.value = true
      startCountdown()
    }
  }
  catch (error) {
    console.error('发送验证码失败:', error)
  }
  finally {
    isSending.value = false
  }
}

// 验证验证码
async function handleVerify(verificationCode: string) {
  if (verificationCode.length !== props.length) {
    return
  }

  try {
    await emit('verify', verificationCode)
  }
  catch (error) {
    console.error('验证码验证失败:', error)
  }
}

// 开始倒计时
function startCountdown() {
  if (isCountingDown.value) {
    return
  }

  isCountingDown.value = true
  remainingTime.value = props.countdown

  countdownTimer = setInterval(() => {
    remainingTime.value--
    emit('countdown-tick', remainingTime.value)

    if (remainingTime.value <= 0) {
      stopCountdown()
      emit('countdown-end')
    }
  }, 1000)
}

// 停止倒计时
function stopCountdown() {
  if (countdownTimer) {
    clearInterval(countdownTimer)
    countdownTimer = null
  }
  isCountingDown.value = false
  remainingTime.value = 0
}

// 重置状态
function reset() {
  stopCountdown()
  code.value = ''
  hasSent.value = false
  isSending.value = false
}

// 监听target变化，重置状态
watch(() => props.target, () => {
  reset()
})

// 组件卸载时清理定时器
onUnmounted(() => {
  stopCountdown()
})

// 暴露方法
defineExpose({
  reset,
  send: handleSend,
  verify: handleVerify,
  startCountdown,
  stopCountdown,
})
</script>

<template>
  <div :class="cn('flex items-center gap-2', props.class)">
    <!-- 验证码输入框 -->
    <Input
      :model-value="code"
      :placeholder="placeholder"
      :disabled="disabled"
      :readonly="readonly"
      :variant="variant"
      :size="size"
      :maxlength="length"
      class="flex-1"
      @update:model-value="handleCodeChange"
    />

    <!-- 发送按钮 -->
    <Button
      :variant="buttonVariant"
      :size="size"
      :disabled="!canSend"
      class="shrink-0 min-w-[100px]"
      @click="handleSend"
    >
      {{ buttonText }}
    </Button>
  </div>
</template>
