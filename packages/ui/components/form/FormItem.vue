<script setup lang="ts">
import { computed, inject } from 'vue'
import { cn } from '~/lib/utils'

export interface FormItemProps {
  // 字段名
  name: string
  // 字段标签
  label?: string
  // 字段描述
  description?: string
  // 是否必填
  required?: boolean
  // 是否禁用
  disabled?: boolean
  // 错误信息（直接传入）
  error?: string
  // 自定义类名
  class?: string
  // 标签类名
  labelClass?: string
  // 错误类名
  errorClass?: string
}

const props = withDefaults(defineProps<FormItemProps>(), {
  required: false,
  disabled: false,
  class: '',
  labelClass: '',
  errorClass: '',
})

// 注入表单上下文
const formContext = inject('formContext', null)

// 计算字段状态
const field = computed(() => {
  if (!formContext)
    return null
  return formContext.fields.value[props.name]
})

const hasError = computed(() => {
  // 优先使用直接传入的error属性
  if (props.error) return true
  return field.value?.error && field.value?.touched
})

const showError = computed(() => {
  // 如果有直接传入的error，直接显示
  if (props.error) return true
  return hasError.value && formContext?.showErrors.value
})

const errorMessage = computed(() => {
  // 优先使用直接传入的error
  if (props.error) return props.error
  return field.value?.error
})

const isDisabled = computed(() => {
  return props.disabled || formContext?.disabled.value
})

// 处理字段值变化
function handleChange(value: any) {
  if (!formContext)
    return
  formContext.updateField(props.name, value)
}

// 处理字段失焦
function handleBlur() {
  if (!formContext)
    return
  formContext.touchField(props.name)
  if (formContext.validateOnBlur.value) {
    formContext.validateField(props.name)
  }
}

// 处理字段聚焦
function handleFocus() {
  if (!formContext)
    return
  // 清除错误状态（可选）
  if (field.value?.error) {
    formContext.clearFieldError(props.name)
  }
}

// 样式计算
const containerClasses = computed(() => {
  return cn(
    'space-y-2',
    props.class,
  )
})

const labelClasses = computed(() => {
  return cn(
    'block text-sm font-medium text-foreground',
    {
      'text-destructive': showError.value,
      'text-muted-foreground': isDisabled.value,
    },
    props.labelClass,
  )
})

const errorClasses = computed(() => {
  return cn(
    'text-sm text-destructive',
    props.errorClass,
  )
})

// 提供字段上下文给子组件
const fieldContext = {
  name: props.name,
  value: computed(() => field.value?.value),
  error: computed(() => field.value?.error),
  touched: computed(() => field.value?.touched),
  hasError,
  showError,
  isDisabled,
  handleChange,
  handleBlur,
  handleFocus,
}

provide('fieldContext', fieldContext)
</script>

<template>
  <div :class="containerClasses">
    <!-- 标签 -->
    <label
      v-if="label"
      :for="name"
      :class="labelClasses"
    >
      {{ label }}
      <span v-if="required" class="text-destructive ml-1">*</span>
    </label>

    <!-- 描述 -->
    <p v-if="description && !showError" class="text-sm text-muted-foreground">
      {{ description }}
    </p>

    <!-- 字段内容插槽 -->
    <div>
      <slot
        :field="field"
        :has-error="hasError"
        :show-error="showError"
        :is-disabled="isDisabled"
        :handle-change="handleChange"
        :handle-blur="handleBlur"
        :handle-focus="handleFocus"
        :field-context="fieldContext"
      />
    </div>

    <!-- 错误信息 -->
    <p v-if="showError" :class="errorClasses">
      {{ errorMessage }}
    </p>
  </div>
</template>
