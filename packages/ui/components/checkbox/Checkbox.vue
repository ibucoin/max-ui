<script setup lang="ts">
import { computed } from 'vue'
import { cn } from '@/lib/utils'

export interface CheckboxProps {
  modelValue?: boolean
  checked?: boolean
  id?: string
  name?: string
  value?: string
  disabled?: boolean
  required?: boolean
  class?: string
  label?: string
}

const props = withDefaults(defineProps<CheckboxProps>(), {
  modelValue: false,
  checked: false,
  disabled: false,
  required: false,
  label: '',
})

const emits = defineEmits<{
  'update:modelValue': [value: boolean]
  'update:checked': [value: boolean]
}>()

// 支持 v-model 和 checked 两种方式
const isChecked = computed(() => {
  return props.modelValue !== undefined ? props.modelValue : props.checked
})

const checkboxClasses = computed(() => {
  return cn(
    'peer h-4 w-4 shrink-0 rounded-sm border border-primary ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
    isChecked.value
      ? 'bg-primary text-primary-foreground'
      : 'border-input bg-background hover:bg-accent hover:text-accent-foreground',
    'data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground',
    props.class,
  )
})

function handleToggle() {
  if (props.disabled)
    return

  const newValue = !isChecked.value
  emits('update:modelValue', newValue)
  emits('update:checked', newValue)
}
</script>

<template>
  <div class="flex items-center space-x-2">
    <button
      :id="id"
      type="button"
      role="checkbox"
      :aria-checked="isChecked"
      :aria-disabled="disabled"
      :data-state="isChecked ? 'checked' : 'unchecked'"
      :data-disabled="disabled ? '' : undefined"
      :class="checkboxClasses"
      :disabled="disabled"
      @click="handleToggle"
    >
      <!-- 选中状态的勾选图标 -->
      <svg
        v-if="isChecked"
        width="15"
        height="15"
        viewBox="0 0 15 15"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        class="h-4 w-4"
      >
        <path
          d="m11.4669 3.72684c.1638-.1638.4296-.1638.5934 0 .1638.16381.1638.42957 0 .59338l-6.31046 6.31048c-.16381.1638-.42957.1638-.59338 0l-2.81066-2.8107c-.16381-.1638-.16381-.42957 0-.59338.16381-.16381.42957-.16381.59338 0l2.51397 2.51397 6.01077-6.01079z"
          fill="currentColor"
          fill-rule="evenodd"
          clip-rule="evenodd"
        />
      </svg>

      <!-- 隐藏的原生 input 用于表单提交 -->
      <input
        :name="name"
        :value="value"
        :checked="isChecked"
        :disabled="disabled"
        :required="required"
        type="checkbox"
        tabindex="-1"
        class="absolute h-4 w-4 opacity-0 pointer-events-none"
        style="transform: translateX(-100%)"
      >
    </button>
    
    <!-- 标签 -->
    <label
      v-if="label"
      :for="id"
      class="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
      @click="handleToggle"
    >
      {{ label }}
    </label>
  </div>
</template>
