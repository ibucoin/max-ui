<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { cn } from '~/lib/utils'

export interface SelectOption {
  label: string
  value: string
  disabled?: boolean
}

export interface SelectProps {
  modelValue?: string
  options: SelectOption[]
  placeholder?: string
  disabled?: boolean
  required?: boolean
  name?: string
  class?: string
}

const props = withDefaults(defineProps<SelectProps>(), {
  placeholder: '请选择...',
  disabled: false,
  required: false,
})

const emits = defineEmits<{
  'update:modelValue': [value: string]
  'change': [value: string]
}>()

const isOpen = ref(false)
const selectRef = ref<HTMLDivElement>()
const triggerRef = ref<HTMLButtonElement>()

const selectedOption = computed(() => {
  return props.options.find(option => option.value === props.modelValue)
})

const displayText = computed(() => {
  return selectedOption.value?.label || props.placeholder
})

function toggleSelect() {
  if (!props.disabled) {
    isOpen.value = !isOpen.value
  }
}

function selectOption(option: SelectOption) {
  if (!option.disabled) {
    emits('update:modelValue', option.value)
    emits('change', option.value)
    isOpen.value = false
    triggerRef.value?.focus()
  }
}

function handleKeydown(event: KeyboardEvent) {
  if (props.disabled) return

  switch (event.key) {
    case 'Enter':
    case ' ':
      event.preventDefault()
      toggleSelect()
      break
    case 'Escape':
      isOpen.value = false
      triggerRef.value?.focus()
      break
    case 'ArrowDown':
      event.preventDefault()
      if (!isOpen.value) {
        isOpen.value = true
      } else {
        // 简单实现：选择下一个选项
        const currentIndex = props.options.findIndex(opt => opt.value === props.modelValue)
        const nextIndex = currentIndex < props.options.length - 1 ? currentIndex + 1 : 0
        const nextOption = props.options[nextIndex]
        if (nextOption && !nextOption.disabled) {
          selectOption(nextOption)
        }
      }
      break
    case 'ArrowUp':
      event.preventDefault()
      if (!isOpen.value) {
        isOpen.value = true
      } else {
        // 简单实现：选择上一个选项
        const currentIndex = props.options.findIndex(opt => opt.value === props.modelValue)
        const prevIndex = currentIndex > 0 ? currentIndex - 1 : props.options.length - 1
        const prevOption = props.options[prevIndex]
        if (prevOption && !prevOption.disabled) {
          selectOption(prevOption)
        }
      }
      break
  }
}

function handleClickOutside(event: Event) {
  if (selectRef.value && !selectRef.value.contains(event.target as Node)) {
    isOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})

const triggerClasses = computed(() => {
  return cn(
    'flex h-9 w-full items-center justify-between whitespace-nowrap rounded-md border border-input bg-background px-3 py-2 text-sm transition-colors placeholder:text-muted-foreground focus:outline-none focus:border-primary disabled:cursor-not-allowed disabled:opacity-50',
    isOpen.value && 'border-primary',
    '[&>span]:line-clamp-1',
    props.class
  )
})

</script>

<template>
  <div ref="selectRef" class="relative">
    <button
      ref="triggerRef"
      type="button"
      role="combobox"
      :aria-expanded="isOpen"
      :aria-haspopup="true"
      :disabled="disabled"
      :class="triggerClasses"
      @click="toggleSelect"
      @keydown="handleKeydown"
    >
      <span :class="{ 'text-muted-foreground': !selectedOption }">
        {{ displayText }}
      </span>
      <svg
        width="15"
        height="15"
        viewBox="0 0 15 15"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        class="h-4 w-4 opacity-50 transition-all duration-200 ease-in-out"
        :class="{ 'rotate-180 opacity-100': isOpen }"
        aria-hidden="true"
      >
        <path
          d="m4.93179 5.43179c.15146-.15147.39654-.15147.54801 0l2.51984 2.51984 2.5198-2.51984c.1515-.15147.3965-.15147.548 0 .1515.15146.1515.39654 0 .54801l-2.7938 2.79381c-.1515.15146-.3965.15146-.548 0l-2.79381-2.79381c-.15147-.15147-.15147-.39655 0-.54801z"
          fill="currentColor"
          fill-rule="evenodd"
          clip-rule="evenodd"
        />
      </svg>
    </button>

    <!-- 下拉选项 -->
    <Transition
      enter-active-class="transition-all duration-200 ease-out"
      enter-from-class="opacity-0 scale-95 translate-y-[-2px]"
      enter-to-class="opacity-100 scale-100 translate-y-0"
      leave-active-class="transition-all duration-150 ease-in"
      leave-from-class="opacity-100 scale-100 translate-y-0"
      leave-to-class="opacity-0 scale-95 translate-y-[-2px]"
    >
      <div
        v-if="isOpen"
        :class="cn(
          'relative z-50 max-h-96 min-w-[8rem] overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-md',
          'absolute top-full left-0 mt-0.5 w-full'
        )"
        :data-state="isOpen ? 'open' : 'closed'"
      >
        <div class="p-1">
        <div
          v-for="option in options"
          :key="option.value"
          role="option"
          :aria-selected="option.value === modelValue"
          :class="cn(
            'relative flex w-full cursor-pointer select-none items-center rounded-sm py-1.5 pl-2 pr-8 text-sm outline-none transition-colors',
            option.disabled
              ? 'pointer-events-none opacity-50 cursor-not-allowed'
              : 'hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground',
            option.value === modelValue && 'bg-accent text-accent-foreground'
          )"
          @click="selectOption(option)"
        >
          {{ option.label }}
          <!-- 选中状态的勾选图标 -->
          <svg
            v-if="option.value === modelValue"
            width="15"
            height="15"
            viewBox="0 0 15 15"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            class="absolute right-2 h-4 w-4"
          >
            <path
              d="m11.4669 3.72684c.1638-.1638.4296-.1638.5934 0 .1638.16381.1638.42957 0 .59338l-6.31046 6.31048c-.16381.1638-.42957.1638-.59338 0l-2.81066-2.8107c-.16381-.1638-.16381-.42957 0-.59338.16381-.16381.42957-.16381.59338 0l2.51397 2.51397 6.01077-6.01079z"
              fill="currentColor"
              fill-rule="evenodd"
              clip-rule="evenodd"
            />
          </svg>
        </div>
        </div>
      </div>
    </Transition>

    <!-- 隐藏的原生 select 用于表单提交 -->
    <select
      v-if="name"
      :name="name"
      :value="modelValue"
      :disabled="disabled"
      :required="required"
      class="sr-only"
      tabindex="-1"
    >
      <option
        v-for="option in options"
        :key="option.value"
        :value="option.value"
        :disabled="option.disabled"
      >
        {{ option.label }}
      </option>
    </select>
  </div>
</template>
