<script setup lang="ts">
import { computed } from 'vue'
import { cn } from '~/lib/utils'

export type LoadingState = 'loading' | 'error' | 'success' | 'empty'
export type LoadingType = 'spinner' | 'dots' | 'pulse' | 'bars'
export type LoadingSize = 'sm' | 'md' | 'lg'
export type LoadingColor = 'primary' | 'secondary' | 'muted' | 'destructive' | 'white' | 'black'

export interface LoadingProps {
  // 状态类型
  state?: LoadingState
  // 加载动画类型（仅在 loading 状态下有效）
  type?: LoadingType
  // 尺寸
  size?: LoadingSize
  // 颜色
  color?: LoadingColor
  // 文本
  text?: string
  // 是否显示文本
  showText?: boolean
  // 是否显示自定义内容
  showCustomContent?: boolean
  // 自定义类名
  class?: string
  // 是否居中
  center?: boolean
}

const props = withDefaults(defineProps<LoadingProps>(), {
  state: 'loading',
  size: 'md',
  type: 'spinner',
  color: 'primary',
  showText: false,
  showCustomContent: false,
  center: true,
})

// 尺寸映射
const sizeMap = {
  sm: 'w-4 h-4',
  md: 'w-6 h-6',
  lg: 'w-8 h-8',
}

const spinnerSizeMap = {
  sm: 'w-4 h-4 border-2',
  md: 'w-6 h-6 border-3',
  lg: 'w-8 h-8 border-4',
}

// 颜色映射
const colorMap = {
  primary: 'border-primary',
  secondary: 'border-secondary',
  muted: 'border-muted-foreground',
  destructive: 'border-destructive',
  white: 'border-white',
  black: 'border-black',
}

// 文本颜色映射
const textColorMap = {
  primary: 'text-primary',
  secondary: 'text-secondary',
  muted: 'text-muted-foreground',
  destructive: 'text-destructive',
  white: 'text-white',
  black: 'text-black',
}

// 状态图标映射
const stateIconMap = {
  loading: '',
  error: 'M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
  success: 'M5 13l4 4L19 7',
  empty: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
}

// 状态颜色映射
const stateColorMap = {
  loading: 'text-primary',
  error: 'text-destructive',
  success: 'text-green-600',
  empty: 'text-muted-foreground',
}

// 计算样式
const containerClasses = computed(() => {
  return cn(
    'flex items-center space-x-2',
    props.center ? 'justify-center' : 'justify-start',
    props.class,
  )
})

const spinnerClasses = computed(() => {
  return cn(
    'rounded-full animate-spin border-t-transparent',
    spinnerSizeMap[props.size],
    colorMap[props.color],
  )
})

const textClasses = computed(() => {
  return cn(
    'text-sm font-medium',
    props.state === 'loading' ? textColorMap[props.color] : stateColorMap[props.state],
  )
})

const iconClasses = computed(() => {
  return cn(
    sizeMap[props.size],
    stateColorMap[props.state],
  )
})
</script>

<template>
  <div :class="containerClasses">
    <!-- 自定义内容插槽 -->
    <div v-if="showCustomContent" class="w-full">
      <slot :state="state" :size="size" :color="color">
        <!-- 默认自定义内容 -->
        <div class="flex flex-col items-center space-y-3">
          <!-- 状态图标或动画 -->
          <div v-if="state === 'loading'">
            <!-- Spinner 类型 -->
            <div v-if="type === 'spinner'" :class="spinnerClasses" />

            <!-- Dots 类型 -->
            <div v-else-if="type === 'dots'" class="flex space-x-1">
              <div
                v-for="i in 3"
                :key="i"
                class="w-2 h-2 rounded-full animate-pulse" :class="[
                  colorMap[color].replace('border-', 'bg-'),
                ]"
                :style="{ animationDelay: `${(i - 1) * 0.2}s` }"
              />
            </div>

            <!-- Pulse 类型 -->
            <div
              v-else-if="type === 'pulse'" class="rounded-full animate-pulse" :class="[
                sizeMap[size],
                colorMap[color].replace('border-', 'bg-'),
              ]"
            />

            <!-- Bars 类型 -->
            <div v-else-if="type === 'bars'" class="flex space-x-1">
              <div
                v-for="i in 4"
                :key="i"
                class="w-1 rounded-full animate-pulse" :class="[
                  colorMap[color].replace('border-', 'bg-'),
                ]"
                :style="{
                  height: size === 'sm' ? '12px' : size === 'md' ? '16px' : '20px',
                  animationDelay: `${(i - 1) * 0.1}s`,
                }"
              />
            </div>
          </div>

          <!-- 非 loading 状态的图标 -->
          <div v-else-if="stateIconMap[state]" :class="iconClasses">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" class="w-full h-full">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="stateIconMap[state]" />
            </svg>
          </div>

          <!-- 文本 -->
          <span v-if="showText && text" :class="textClasses">
            {{ text }}
          </span>

          <!-- 额外内容插槽 -->
          <slot name="extra" :state="state" :size="size" :color="color" />
        </div>
      </slot>
    </div>

    <!-- 简单模式 -->
    <div v-else class="flex items-center space-x-2">
      <!-- Loading 状态 -->
      <div v-if="state === 'loading'">
        <!-- Spinner 类型 -->
        <div v-if="type === 'spinner'" :class="spinnerClasses" />

        <!-- Dots 类型 -->
        <div v-else-if="type === 'dots'" class="flex space-x-1">
          <div
            v-for="i in 3"
            :key="i"
            class="w-2 h-2 rounded-full animate-pulse" :class="[
              colorMap[color].replace('border-', 'bg-'),
            ]"
            :style="{ animationDelay: `${(i - 1) * 0.2}s` }"
          />
        </div>

        <!-- Pulse 类型 -->
        <div
          v-else-if="type === 'pulse'" class="rounded-full animate-pulse" :class="[
            sizeMap[size],
            colorMap[color].replace('border-', 'bg-'),
          ]"
        />

        <!-- Bars 类型 -->
        <div v-else-if="type === 'bars'" class="flex space-x-1">
          <div
            v-for="i in 4"
            :key="i"
            class="w-1 rounded-full animate-pulse" :class="[
              colorMap[color].replace('border-', 'bg-'),
            ]"
            :style="{
              height: size === 'sm' ? '12px' : size === 'md' ? '16px' : '20px',
              animationDelay: `${(i - 1) * 0.1}s`,
            }"
          />
        </div>
      </div>

      <!-- 非 loading 状态的图标 -->
      <div v-else-if="stateIconMap[state]" :class="iconClasses">
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" class="w-full h-full">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="stateIconMap[state]" />
        </svg>
      </div>

      <!-- 文本 -->
      <span v-if="showText && text" :class="textClasses">
        {{ text }}
      </span>
    </div>
  </div>
</template>
