<script setup lang="ts">
import { useInfiniteScroll } from '@vueuse/core'
import { computed, ref, watch } from 'vue'
import { cn } from '@/lib/utils'

export interface InfiniteScrollItem {
  id: string | number
  [key: string]: any
}

export interface LoadResult {
  items: InfiniteScrollItem[]
  hasMore?: boolean // 可选，如果不提供则通过 items.length === 0 判断
  nextPage?: any // 下一页的参数，可以是页码、游标等
}

export interface InfiniteScrollProps {
  // 加载函数，返回 Promise<LoadResult | InfiniteScrollItem[]>
  // 如果返回 LoadResult，则使用其中的 hasMore 判断
  // 如果返回 InfiniteScrollItem[]，则通过空数组判断是否结束
  loadFunction: (params: any) => Promise<LoadResult | InfiniteScrollItem[]>
  // 初始参数，会传递给 loadFunction
  initialParams?: any
  // 触发距离（像素），设置大一点可以提前加载避免 loading 状态
  distance?: number
  // 是否立即加载
  immediate?: boolean
  // 是否禁用
  disabled?: boolean
  // 自定义类名
  class?: string
  // 容器高度
  height?: string
  // 加载中文本
  loadingText?: string
  // 无更多数据文本
  noMoreText?: string
  // 加载失败文本
  errorText?: string
  // 重试按钮文本
  retryText?: string
  // 是否显示状态指示器
  showStatusIndicator?: boolean
}

const props = withDefaults(defineProps<InfiniteScrollProps>(), {
  initialParams: {},
  distance: 100, // 默认 100px，提前加载避免 loading 状态
  immediate: true,
  disabled: false,
  class: '',
  height: '400px',
  loadingText: '加载中...',
  noMoreText: '没有更多数据了',
  errorText: '加载失败',
  retryText: '重试',
  showStatusIndicator: false,
})

const emit = defineEmits<{
  loadSuccess: [items: InfiniteScrollItem[], params: any]
  loadError: [error: Error, params: any]
  loadComplete: [totalItems: number]
}>()

// 数据管理
const items = ref<InfiniteScrollItem[]>([])
const currentParams = ref<any>(props.initialParams)
const loading = ref(false)
const hasMore = ref(true)
const error = ref<Error | null>(null)

// 容器引用
const container = ref<HTMLElement>()

// 计算属性
const isEmpty = computed(() => items.value.length === 0 && !loading.value)
const showNoMore = computed(() => !hasMore.value && items.value.length > 0 && !loading.value)
const showError = computed(() => error.value !== null && !loading.value)

// 加载函数
async function loadMore() {
  if (loading.value || !hasMore.value || props.disabled)
    return

  loading.value = true
  error.value = null

  try {
    const result = await props.loadFunction(currentParams.value)

    // 处理返回结果
    let newItems: InfiniteScrollItem[] = []
    let resultHasMore: boolean | undefined
    let nextParams: any

    if (Array.isArray(result)) {
      // 如果返回的是数组，通过数据长度判断是否结束
      newItems = result
      // 如果返回的数据少于请求的 pageSize，说明没有更多数据了
      const requestedPageSize = currentParams.value.pageSize || 20
      resultHasMore = result.length >= requestedPageSize
    }
    else {
      // 如果返回的是 LoadResult 对象
      newItems = result.items
      resultHasMore = result.hasMore
      nextParams = result.nextPage
    }

    if (newItems.length === 0) {
      // 返回空数组时认为没有更多数据
      hasMore.value = false
    }
    else {
      items.value.push(...newItems)

      // 更新参数
      if (nextParams !== undefined) {
        currentParams.value = nextParams
      }

      // 更新 hasMore 状态
      if (resultHasMore !== undefined) {
        hasMore.value = resultHasMore
      }

      emit('loadSuccess', newItems, currentParams.value)
    }
  }
  catch (err) {
    error.value = err as Error
    emit('loadError', err as Error, currentParams.value)
  }
  finally {
    loading.value = false
  }
}

// 重试函数
function retry() {
  error.value = null
  loadMore()
}

// 重置函数
function reset() {
  items.value = []
  currentParams.value = props.initialParams
  hasMore.value = true
  error.value = null
  loading.value = false

  // 如果设置了立即加载，则重新加载第一页
  if (props.immediate) {
    loadMore()
  }
}

// 更新参数并重新加载（用于 tab 切换、筛选条件变化等）
function updateParams(newParams: any) {
  items.value = []
  currentParams.value = { ...props.initialParams, ...newParams }
  hasMore.value = true
  error.value = null
  loading.value = false

  // 如果设置了立即加载，则重新加载第一页
  if (props.immediate) {
    loadMore()
  }
}

// 使用 VueUse 的 useInfiniteScroll
useInfiniteScroll(
  container,
  loadMore,
  {
    distance: props.distance, // 距离底部的像素数
    canLoadMore: () => hasMore.value && !props.disabled,
  },
)

// 监听 immediate 属性
watch(() => props.immediate, (newVal) => {
  if (newVal && isEmpty.value) {
    loadMore()
  }
}, { immediate: true })

// 监听 disabled 属性
watch(() => props.disabled, (newVal) => {
  if (newVal) {
    loading.value = false
  }
})

// 暴露方法给父组件
defineExpose({
  reset,
  updateParams,
  loadMore,
  items: computed(() => items.value),
  currentParams: computed(() => currentParams.value),
  hasMore: computed(() => hasMore.value),
  loading: computed(() => loading.value),
  error: computed(() => error.value),
})

// 样式计算
const containerClasses = computed(() => {
  return cn(
    'overflow-y-auto border border-border rounded-lg',
    props.class,
  )
})
</script>

<template>
  <div
    ref="container"
    :class="containerClasses"
    :style="{ height }"
  >
    <!-- 状态指示器 -->
    <div v-if="showStatusIndicator" class="flex items-center justify-between p-2 bg-muted/50 border-b border-border text-xs">
      <div class="flex items-center space-x-4">
        <span class="text-muted-foreground">
          已加载: {{ items.length }} 条
        </span>
        <span class="text-muted-foreground">
          当前参数: {{ JSON.stringify(currentParams) }}
        </span>
        <span class="text-muted-foreground">
          触发距离: {{ distance }}px
        </span>
        <span class="text-muted-foreground">
          状态:
          <span
            :class="{
              'text-blue-600': loading,
              'text-green-600': !loading && !error && hasMore,
              'text-orange-600': !loading && !error && !hasMore,
              'text-red-600': error,
            }"
          >
            {{ loading ? '加载中' : error ? '错误' : hasMore ? '可加载' : '已完成' }}
          </span>
        </span>
      </div>
      <div class="flex items-center space-x-2">
        <button
          v-if="!loading && hasMore"
          class="px-2 py-1 text-xs bg-primary text-primary-foreground rounded hover:bg-primary/90 transition-colors"
          @click="loadMore"
        >
          手动加载
        </button>
        <button
          class="px-2 py-1 text-xs bg-muted text-muted-foreground rounded hover:bg-muted/80 transition-colors"
          @click="reset"
        >
          重置
        </button>
        <button
          class="px-2 py-1 text-xs bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
          @click="updateParams({ page: 1, pageSize: 10, filter: 'new' })"
        >
          更新参数
        </button>
      </div>
    </div>
    <!-- 列表内容 -->
    <div class="p-4">
      <slot :items="items" :loading="loading" :has-more="hasMore" :error="error">
        <div v-for="item in items" :key="item.id" class="p-3 border-b border-border last:border-b-0">
          <slot name="item" :item="item" :index="items.indexOf(item)">
            <div class="text-sm text-muted-foreground">
              项目 {{ item.id }}
            </div>
          </slot>
        </div>
      </slot>
    </div>

    <!-- 加载状态 -->
    <div v-if="loading" class="flex items-center justify-center p-6 bg-muted/30 border-t border-border">
      <div class="flex flex-col items-center space-y-3">
        <div class="flex items-center space-x-3">
          <div class="w-6 h-6 border-3 border-primary border-t-transparent rounded-full animate-spin" />
          <span class="text-sm font-medium text-foreground">{{ loadingText }}</span>
        </div>
        <div class="text-xs text-muted-foreground">
          正在加载数据...
        </div>
      </div>
    </div>

    <!-- 错误状态 -->
    <div v-if="showError" class="flex flex-col items-center justify-center p-6 bg-destructive/10 border-t border-destructive/20">
      <div class="flex flex-col items-center space-y-3">
        <div class="flex items-center space-x-2">
          <div class="w-5 h-5 text-destructive">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <span class="text-sm font-medium text-destructive">{{ errorText }}</span>
        </div>
        <div class="text-xs text-muted-foreground">
          数据加载失败
        </div>
        <button
          class="px-4 py-2 text-sm bg-destructive text-destructive-foreground rounded-md hover:bg-destructive/90 transition-colors"
          @click="retry"
        >
          {{ retryText }}
        </button>
      </div>
    </div>

    <!-- 无更多数据 -->
    <div v-if="showNoMore" class="flex items-center justify-center p-6 bg-green-50 border-t border-green-200">
      <div class="flex flex-col items-center space-y-2">
        <div class="flex items-center space-x-2">
          <div class="w-5 h-5 text-green-600">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <span class="text-sm font-medium text-green-800">{{ noMoreText }}</span>
        </div>
        <div class="text-xs text-green-600">
          共加载了 {{ items.length }} 条数据
        </div>
      </div>
    </div>

    <!-- 空状态 -->
    <div v-if="isEmpty" class="flex items-center justify-center p-8">
      <div class="flex flex-col items-center space-y-3">
        <div class="w-12 h-12 text-muted-foreground/50">
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
        <div class="text-sm text-muted-foreground">
          暂无数据
        </div>
      </div>
    </div>
  </div>
</template>
