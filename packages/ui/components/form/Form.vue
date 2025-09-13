<script setup lang="ts">
import type { z } from 'zod'
import { computed, provide, ref, watch } from 'vue'
import { cn } from '@/lib/utils'

export interface FormField {
  name: string
  value: any
  error?: string
  touched?: boolean
  required?: boolean
  disabled?: boolean
}

export interface FormProps {
  // 表单数据
  modelValue?: Record<string, any>
  // 初始值
  initialValues?: Record<string, any>
  // Zod 验证模式
  schema?: z.ZodSchema<any>
  // 是否禁用整个表单
  disabled?: boolean
  // 是否显示验证错误
  showErrors?: boolean
  // 是否在失焦时验证
  validateOnBlur?: boolean
  // 是否在输入时验证
  validateOnChange?: boolean
  // 自定义类名
  class?: string
}

export interface FormEmits {
  (e: 'update:modelValue', value: Record<string, any>): void
  (e: 'submit', values: Record<string, any>): void
  (e: 'validate', errors: Record<string, string>): void
  (e: 'field-change', field: string, value: any): void
  (e: 'field-error', field: string, error: string): void
}

const props = withDefaults(defineProps<FormProps>(), {
  modelValue: () => ({}),
  initialValues: () => ({}),
  schema: undefined,
  disabled: false,
  showErrors: true,
  validateOnBlur: true,
  validateOnChange: false,
  class: '',
})

const emit = defineEmits<FormEmits>()

// 表单字段状态
const fields = ref<Record<string, FormField>>({})
const isSubmitting = ref(false)
const isValid = ref(true)

// 初始化字段
function initializeFields() {
  const values = { ...props.initialValues, ...props.modelValue }
  Object.keys(values).forEach((name) => {
    fields.value[name] = {
      name,
      value: values[name],
      error: '',
      touched: false,
      required: false, // 将通过 zod schema 确定
      disabled: props.disabled,
    }
  })
}

// 更新字段值
function updateField(name: string, value: any) {
  if (!fields.value[name]) {
    fields.value[name] = {
      name,
      value,
      error: '',
      touched: false,
      required: false, // 将通过 zod schema 确定
      disabled: props.disabled,
    }
  }
  else {
    fields.value[name].value = value
  }

  // 触发验证
  if (props.validateOnChange) {
    validateField(name)
  }

  // 更新 modelValue
  const formData = getFormData()
  emit('update:modelValue', formData)
  emit('field-change', name, value)
}

// 标记字段为已触摸
function touchField(name: string) {
  if (fields.value[name]) {
    fields.value[name].touched = true
  }
}

// 验证单个字段
function validateField(name: string): boolean {
  const field = fields.value[name]
  if (!field || !props.schema)
    return true

  try {
    // 使用 zod 验证单个字段
    const formData = getFormData()
    const result = props.schema.safeParse(formData)

    if (!result.success) {
      const fieldError = result.error.issues.find(issue =>
        issue.path.includes(name) || issue.path[0] === name,
      )

      if (fieldError) {
        field.error = fieldError.message
        emit('field-error', name, fieldError.message)
        return false
      }
    }

    field.error = ''
    return true
  }
  catch (error) {
    field.error = '验证失败'
    emit('field-error', name, '验证失败')
    return false
  }
}

// 验证所有字段
function validateForm(): boolean {
  if (!props.schema) {
    isValid.value = true
    return true
  }

  try {
    const formData = getFormData()
    const result = props.schema.safeParse(formData)

    if (!result.success) {
      const errors: Record<string, string> = {}

      // 清除所有字段错误
      Object.keys(fields.value).forEach((name) => {
        fields.value[name].error = ''
      })

      // 设置新的错误
      result.error.issues.forEach((issue) => {
        const fieldName = Array.isArray(issue.path) ? issue.path[0] : issue.path
        if (fields.value[fieldName]) {
          fields.value[fieldName].error = issue.message
          errors[fieldName] = issue.message
        }
      })

      isValid.value = false
      emit('validate', errors)
      return false
    }

    // 清除所有错误
    Object.keys(fields.value).forEach((name) => {
      fields.value[name].error = ''
    })

    isValid.value = true
    emit('validate', {})
    return true
  }
  catch (error) {
    isValid.value = false
    emit('validate', { general: '验证失败' })
    return false
  }
}

// 获取表单数据
function getFormData(): Record<string, any> {
  const data: Record<string, any> = {}
  Object.keys(fields.value).forEach((name) => {
    data[name] = fields.value[name].value
  })
  return data
}

// 重置表单
function resetForm() {
  Object.keys(fields.value).forEach((name) => {
    fields.value[name].value = props.initialValues[name] || ''
    fields.value[name].error = ''
    fields.value[name].touched = false
  })

  const formData = getFormData()
  emit('update:modelValue', formData)
}

// 设置字段值
function setFieldValue(name: string, value: any) {
  updateField(name, value)
}

// 设置字段错误
function setFieldError(name: string, error: string) {
  if (fields.value[name]) {
    fields.value[name].error = error
  }
}

// 清除字段错误
function clearFieldError(name: string) {
  if (fields.value[name]) {
    fields.value[name].error = ''
  }
}

// 提交表单
async function submitForm() {
  if (isSubmitting.value)
    return

  // 标记所有字段为已触摸
  Object.keys(fields.value).forEach((name) => {
    touchField(name)
  })

  // 验证表单
  if (!validateForm()) {
    return
  }

  isSubmitting.value = true
  try {
    const formData = getFormData()
    emit('submit', formData)
  }
  finally {
    isSubmitting.value = false
  }
}

// 处理表单提交
function handleSubmit(event: Event) {
  event.preventDefault()
  submitForm()
}

// 提供表单上下文
const formContext = {
  fields: computed(() => fields.value),
  updateField,
  touchField,
  validateField,
  validateForm,
  setFieldValue,
  setFieldError,
  clearFieldError,
  resetForm,
  submitForm,
  isSubmitting: computed(() => isSubmitting.value),
  isValid: computed(() => isValid.value),
  disabled: computed(() => props.disabled),
  showErrors: computed(() => props.showErrors),
  validateOnBlur: computed(() => props.validateOnBlur),
  validateOnChange: computed(() => props.validateOnChange),
}

provide('formContext', formContext)

// 监听 modelValue 变化
watch(() => props.modelValue, (newValue) => {
  if (newValue) {
    Object.keys(newValue).forEach((name) => {
      if (fields.value[name]) {
        fields.value[name].value = newValue[name]
      }
    })
  }
}, { deep: true })

// 监听 disabled 变化
watch(() => props.disabled, (newDisabled) => {
  Object.keys(fields.value).forEach((name) => {
    fields.value[name].disabled = newDisabled
  })
})

// 初始化
initializeFields()

// 暴露方法
defineExpose({
  validateForm,
  resetForm,
  submitForm,
  setFieldValue,
  setFieldError,
  clearFieldError,
  getFormData,
  isValid: computed(() => isValid.value),
  isSubmitting: computed(() => isSubmitting.value),
})
</script>

<template>
  <form
    :class="cn('space-y-6', props.class)"
    @submit="handleSubmit"
  >
    <slot
      :fields="fields"
      :is-valid="isValid"
      :is-submitting="isSubmitting"
      :submit-form="submitForm"
      :reset-form="resetForm"
      :validate-form="validateForm"
    />
  </form>
</template>
