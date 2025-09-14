<script setup lang="ts">
import CodePreview from '~/components/CodePreview.vue'
import { InfiniteScroll } from '~/components/ui/infinite-scroll'

useHead({
  title: 'Infinite Scroll - Max UI',
})

// 模拟数据生成
function generateMockData(start: number, count: number) {
  return Array.from({ length: count }, (_, i) => ({
    id: start + i,
    title: `项目 ${start + i}`,
    description: `这是第 ${start + i} 个项目的描述`,
    date: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    status: ['进行中', '已完成', '待开始'][Math.floor(Math.random() * 3)],
  }))
}

// 方式1：返回数组，通过空数组判断结束
// 这是最常见的用法，适合标准的 API 接口
async function mockApiCallArray(params: any) {
  await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000))

  const { page = 1, pageSize = 10 } = params

  // 模拟 API 调用
  const response = await mockGetListAPI(page, pageSize)

  // 如果返回的数据少于 pageSize，说明没有更多数据了
  if (response.length < pageSize) {
    return response // 返回最后一批数据
  }

  return response
}

// 模拟真实的 API 调用
async function mockGetListAPI(page: number, pageSize: number) {
  // 模拟第 5 页后没有更多数据
  if (page > 5) {
    return []
  }

  return generateMockData((page - 1) * pageSize + 1, pageSize)
}

// 方式2：返回 LoadResult 对象，自定义判断逻辑
// 适合 API 返回分页信息的情况
async function mockApiCallObject(params: any) {
  await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000))

  const { page = 1, pageSize = 10, filter } = params

  // 模拟 API 返回分页信息
  const apiResponse = await mockGetListWithPaginationAPI(page, pageSize, filter)

  return {
    items: apiResponse.data,
    hasMore: apiResponse.hasMore, // API 直接告诉是否有更多数据
    nextPage: { page: page + 1, pageSize, filter },
  }
}

// 模拟带分页信息的 API 响应
async function mockGetListWithPaginationAPI(page: number, pageSize: number, filter?: string) {
  // 模拟第 5 页后没有更多数据
  const hasMore = page < 5

  // 如果有筛选条件，可能影响 hasMore 的判断
  const actualHasMore = filter === 'completed' ? page < 3 : hasMore

  return {
    data: generateMockData((page - 1) * pageSize + 1, pageSize),
    hasMore: actualHasMore,
    total: 50, // 总数据量
    currentPage: page,
    totalPages: 5,
  }
}

// 模拟带错误的 API 调用
async function mockApiCallWithError(params: any) {
  await new Promise(resolve => setTimeout(resolve, 1000))

  const { page = 1, pageSize = 10 } = params

  // 模拟第 3 页出错
  if (page === 3) {
    throw new Error('网络请求失败，请稍后重试')
  }

  if (page > 5) {
    return []
  }

  return generateMockData((page - 1) * pageSize + 1, pageSize)
}

// 基础用法 - 标准 API 接口
const basicCode = `<script setup>
import { ref } from 'vue'
import { InfiniteScroll } from '~/components/ui/infinite-scroll'

// 获取组件引用
const infiniteScrollRef = ref()

// 最常见的用法：调用标准 API 接口
async function loadData(params) {
  const { page = 1, pageSize = 10 } = params
  
  // 调用你的 API
  const response = await fetch(\`/api/list?page=\${page}&pageSize=\${pageSize}\`)
  const data = await response.json()
  
  // 直接返回数据，组件会自动判断：
  // - 如果 data.length < pageSize，说明没有更多数据了
  // - 如果 data.length = pageSize，说明可能还有更多数据
  return data
}

// Tab 切换时重新加载
function onTabChange(tab) {
  infiniteScrollRef.value?.updateParams({ 
    page: 1, 
    pageSize: 10, 
    category: tab 
  })
}

// 筛选条件变化时重新加载
function onFilterChange(filter) {
  infiniteScrollRef.value?.updateParams({ 
    page: 1, 
    pageSize: 10, 
    filter 
  })
}
  <` + `/script>

<template>
  <div>
    <!-- Tab 切换示例 -->
    <div class="flex space-x-2 mb-4">
      <button @click="onTabChange('all')" class="px-3 py-1 bg-blue-500 text-white rounded">
        全部
      </button>
      <button @click="onTabChange('tech')" class="px-3 py-1 bg-gray-200 rounded">
        技术
      </button>
      <button @click="onTabChange('design')" class="px-3 py-1 bg-gray-200 rounded">
        设计
      </button>
    </div>

    <InfiniteScroll
      ref="infiniteScrollRef"
      :load-function="loadData"
      :initial-params="{ page: 1, pageSize: 10 }"
      :distance="150"
      height="400px"
      :show-status-indicator="true"
    @loadSuccess="onLoadSuccess"
    @loadError="onLoadError"
    >
      <template #item="{ item }">
        <div class="p-4 border-b border-border">
          <h3 class="font-medium">{{ item.title }}</h3>
          <p class="text-sm text-muted-foreground">{{ item.description }}</p>
        </div>
      </template>
    </InfiniteScroll>
  </div>
  <` + `/template>`

// 高级用法 - API 返回分页信息
const advancedCode = `<script setup>
import { InfiniteScroll } from '~/components/ui/infinite-scroll'

// 当 API 返回分页信息时的用法
async function loadDataWithPagination(params) {
  const { page = 1, pageSize = 10, filter } = params
  
  // 调用 API，返回分页信息
  const response = await fetch(\`/api/list?page=\${page}&pageSize=\${pageSize}&filter=\${filter}\`)
  const result = await response.json()
  
  // API 返回格式：{ data: [], hasMore: true, total: 100 }
  return {
    items: result.data,
    hasMore: result.hasMore, // API 直接告诉是否有更多数据
    nextPage: { page: page + 1, pageSize, filter }
  }
}
  <` + `/script>

<template>
  <InfiniteScroll
    :load-function="loadDataWithPagination"
    :initial-params="{ page: 1, pageSize: 8, filter: 'vip' }"
    height="500px"
    class="bg-gradient-to-b from-blue-50 to-white"
    loading-text="正在加载用户..."
    no-more-text="所有用户已加载完成"
    :show-status-indicator="true"
  >
    <template #item="{ item }">
      <div class="flex items-center space-x-3 p-4 hover:bg-white/50 transition-colors">
        <div class="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
          <span class="text-white font-semibold text-sm">{{ item.id }}</span>
        </div>
        <div>
          <h4 class="font-medium">{{ item.name }}</h4>
          <p class="text-sm text-muted-foreground">{{ item.email }}</p>
        </div>
      </div>
    </template>
  </InfiniteScroll>
  <` + `/template>`

// 错误处理
const errorCode = `<script setup>
import { ref } from 'vue'
import { InfiniteScroll } from '~/components/ui/infinite-scroll'

const mockApiCallWithError = async (params) => {
  await new Promise(resolve => setTimeout(resolve, 1000))
  
  const { page = 1, pageSize = 5 } = params
  
  // 模拟第 3 页出错
  if (page === 3) {
    throw new Error('网络请求失败，请稍后重试')
  }
  
  if (page > 5) {
    return []
  }
  
  const start = (page - 1) * pageSize + 1
  return Array.from({ length: pageSize }, (_, i) => ({
    id: start + i,
    title: \`项目 \${start + i}\`,
    status: ['进行中', '已完成', '待开始'][Math.floor(Math.random() * 3)]
  }))
}

const onLoadError = (error, params) => {
  console.error(\`加载失败:\`, error.message, params)
}
  <` + `/script>

<template>
  <InfiniteScroll
    :load-function="mockApiCallWithError"
    :initial-params="{ page: 1, pageSize: 5 }"
    height="400px"
    :show-status-indicator="true"
    @loadError="onLoadError"
  >
    <template #item="{ item }">
      <div class="p-4 border-b border-border">
        <div class="flex justify-between items-center">
          <h3 class="font-medium">{{ item.title }}</h3>
          <span class="px-2 py-1 text-xs rounded-full" :class="{
            'bg-green-100 text-green-800': item.status === '已完成',
            'bg-blue-100 text-blue-800': item.status === '进行中',
            'bg-gray-100 text-gray-800': item.status === '待开始'
          }">
            {{ item.status }}
          </span>
        </div>
      </div>
    </template>
  </InfiniteScroll>
  <` + `/template>`

// 组件引用
const infiniteScrollRef = ref()
const currentDistance = ref(300)

// 事件处理
function onLoadSuccess(items: any[], params: any) {
  // eslint-disable-next-line no-console
  console.log(`加载成功，共 ${items.length} 条数据`, params)
}

function onLoadError(error: Error, params: any) {
  console.error(`加载失败:`, error.message, params)
}

function onLoadComplete(totalItems: number) {
  // eslint-disable-next-line no-console
  console.log(`所有数据加载完成，共 ${totalItems} 条`)
}

// Tab 切换示例
function onTabChange(tab: string) {
  infiniteScrollRef.value?.updateParams({
    page: 1,
    pageSize: 10,
    category: tab,
  })
}

// 测试 distance 效果
function testDistance() {
  // 重置组件以应用新的 distance 值
  infiniteScrollRef.value?.reset()
}
</script>

<template>
  <div class="space-y-8">
    <!-- 页面标题 -->
    <div class="space-y-2">
      <h1 class="text-3xl font-bold text-foreground">
        Infinite Scroll
      </h1>
      <p class="text-lg text-muted-foreground">
        无限滚动组件，支持自动加载更多数据，内置加载状态和错误处理。
      </p>
    </div>

    <!-- 基础用法 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        基础用法 - 标准 API 接口
      </h2>
      <p class="text-muted-foreground">
        最常见的用法，适合标准的 API 接口。通过返回数据长度判断是否结束。
      </p>
      <div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h4 class="font-medium text-blue-900 mb-2">
          适用场景：
        </h4>
        <ul class="text-sm text-blue-800 space-y-1">
          <li>• API 只返回数据数组，没有分页信息</li>
          <li>• 通过返回数据长度 &lt; pageSize 来判断是否结束</li>
          <li>• 如果第一页就返回 &lt; pageSize 条数据，说明没有更多数据</li>
          <li>• 简单直接，适合大多数标准接口</li>
        </ul>
      </div>

      <CodePreview :code="basicCode" title="标准 API 接口用法">
        <div>
          <!-- Tab 切换示例 -->
          <div class="flex space-x-2 mb-4">
            <button class="px-3 py-1 bg-blue-500 text-white rounded text-sm" @click="onTabChange('all')">
              全部
            </button>
            <button class="px-3 py-1 bg-gray-200 rounded text-sm" @click="onTabChange('tech')">
              技术
            </button>
            <button class="px-3 py-1 bg-gray-200 rounded text-sm" @click="onTabChange('design')">
              设计
            </button>
          </div>

          <!-- Distance 测试 -->
          <div class="flex items-center space-x-2 mb-4">
            <span class="text-sm text-muted-foreground">触发距离:</span>
            <button class="px-2 py-1 bg-green-500 text-white rounded text-xs" @click="currentDistance = 50; testDistance()">
              50px
            </button>
            <button class="px-2 py-1 bg-yellow-500 text-white rounded text-xs" @click="currentDistance = 150; testDistance()">
              150px
            </button>
            <button class="px-2 py-1 bg-red-500 text-white rounded text-xs" @click="currentDistance = 300; testDistance()">
              300px
            </button>
            <span class="text-xs text-muted-foreground">当前: {{ currentDistance }}px</span>
          </div>

          <InfiniteScroll
            ref="infiniteScrollRef"
            :load-function="mockApiCallArray"
            :initial-params="{ page: 1, pageSize: 10 }"
            :distance="currentDistance"
            height="400px"
            :show-status-indicator="true"
            @load-success="onLoadSuccess"
            @load-error="onLoadError"
            @load-complete="onLoadComplete"
          >
            <template #item="{ item }">
              <div class="p-4 border-b border-border">
                <h3 class="font-medium">
                  {{ item.title }}
                </h3>
                <p class="text-sm text-muted-foreground">
                  {{ item.description }}
                </p>
                <div class="flex justify-between items-center mt-2">
                  <span class="text-xs text-muted-foreground">{{ item.date }}</span>
                  <span
                    class="px-2 py-1 text-xs rounded-full" :class="{
                      'bg-green-100 text-green-800': item.status === '已完成',
                      'bg-blue-100 text-blue-800': item.status === '进行中',
                      'bg-gray-100 text-gray-800': item.status === '待开始',
                    }"
                  >
                    {{ item.status }}
                  </span>
                </div>
              </div>
            </template>
          </InfiniteScroll>
        </div>
      </CodePreview>
    </section>

    <!-- 高级用法 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        高级用法 - API 返回分页信息
      </h2>
      <p class="text-muted-foreground">
        当 API 返回分页信息时使用，支持自定义判断逻辑和额外参数传递。
      </p>
      <div class="bg-green-50 border border-green-200 rounded-lg p-4">
        <h4 class="font-medium text-green-900 mb-2">
          适用场景：
        </h4>
        <ul class="text-sm text-green-800 space-y-1">
          <li>• API 返回分页信息（hasMore、total、totalPages 等）</li>
          <li>• 需要传递额外参数（filter、category 等）</li>
          <li>• 需要自定义分页逻辑（游标分页、复杂筛选等）</li>
        </ul>
      </div>

      <CodePreview :code="advancedCode" title="API 返回分页信息用法">
        <InfiniteScroll
          :load-function="mockApiCallObject"
          :initial-params="{ page: 1, pageSize: 8, filter: 'vip' }"
          height="500px"
          class="bg-gradient-to-b from-blue-50 to-white"
          loading-text="正在加载用户..."
          no-more-text="所有用户已加载完成"
          :show-status-indicator="true"
        >
          <template #item="{ item }">
            <div class="flex items-center space-x-3 p-4 hover:bg-white/50 transition-colors">
              <div class="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                <span class="text-white font-semibold text-sm">{{ item.id }}</span>
              </div>
              <div>
                <h4 class="font-medium">
                  {{ item.title }}
                </h4>
                <p class="text-sm text-muted-foreground">
                  {{ item.description }}
                </p>
              </div>
            </div>
          </template>
        </InfiniteScroll>
      </CodePreview>
    </section>

    <!-- 错误处理 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        错误处理
      </h2>
      <p class="text-muted-foreground">
        组件内置错误处理机制，加载失败时会显示重试按钮。
      </p>

      <CodePreview :code="errorCode" title="错误处理">
        <InfiniteScroll
          :load-function="mockApiCallWithError"
          :initial-params="{ page: 1, pageSize: 5 }"
          height="400px"
          :show-status-indicator="true"
          @load-error="onLoadError"
        >
          <template #item="{ item }">
            <div class="p-4 border-b border-border">
              <div class="flex justify-between items-center">
                <h3 class="font-medium">
                  {{ item.title }}
                </h3>
                <span
                  class="px-2 py-1 text-xs rounded-full" :class="{
                    'bg-green-100 text-green-800': item.status === '已完成',
                    'bg-blue-100 text-blue-800': item.status === '进行中',
                    'bg-gray-100 text-gray-800': item.status === '待开始',
                  }"
                >
                  {{ item.status }}
                </span>
              </div>
            </div>
          </template>
        </InfiniteScroll>
      </CodePreview>
    </section>

    <!-- API 文档 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        API 文档
      </h2>

      <div class="space-y-6">
        <!-- Props -->
        <div>
          <h3 class="text-lg font-semibold mb-3">
            Props
          </h3>
          <div class="overflow-x-auto">
            <table class="w-full border-collapse border border-border">
              <thead>
                <tr class="bg-muted">
                  <th class="border border-border px-4 py-2 text-left">
                    属性
                  </th>
                  <th class="border border-border px-4 py-2 text-left">
                    类型
                  </th>
                  <th class="border border-border px-4 py-2 text-left">
                    默认值
                  </th>
                  <th class="border border-border px-4 py-2 text-left">
                    描述
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td class="border border-border px-4 py-2 font-mono">
                    loadFunction
                  </td>
                  <td class="border border-border px-4 py-2">
                    (params: any) => Promise&lt;LoadResult | InfiniteScrollItem[]&gt;
                  </td>
                  <td class="border border-border px-4 py-2">
                    -
                  </td>
                  <td class="border border-border px-4 py-2">
                    加载数据的函数，可返回数组或 LoadResult 对象
                  </td>
                </tr>
                <tr>
                  <td class="border border-border px-4 py-2 font-mono">
                    initialParams
                  </td>
                  <td class="border border-border px-4 py-2">
                    any
                  </td>
                  <td class="border border-border px-4 py-2">
                    {}
                  </td>
                  <td class="border border-border px-4 py-2">
                    初始参数，会传递给 loadFunction
                  </td>
                </tr>
                <tr>
                  <td class="border border-border px-4 py-2 font-mono">
                    distance
                  </td>
                  <td class="border border-border px-4 py-2">
                    number
                  </td>
                  <td class="border border-border px-4 py-2">
                    100
                  </td>
                  <td class="border border-border px-4 py-2">
                    触发加载的距离（像素），设置大一点可以提前加载避免 loading 状态
                  </td>
                </tr>
                <tr>
                  <td class="border border-border px-4 py-2 font-mono">
                    immediate
                  </td>
                  <td class="border border-border px-4 py-2">
                    boolean
                  </td>
                  <td class="border border-border px-4 py-2">
                    true
                  </td>
                  <td class="border border-border px-4 py-2">
                    是否立即加载第一页数据
                  </td>
                </tr>
                <tr>
                  <td class="border border-border px-4 py-2 font-mono">
                    disabled
                  </td>
                  <td class="border border-border px-4 py-2">
                    boolean
                  </td>
                  <td class="border border-border px-4 py-2">
                    false
                  </td>
                  <td class="border border-border px-4 py-2">
                    是否禁用无限滚动
                  </td>
                </tr>
                <tr>
                  <td class="border border-border px-4 py-2 font-mono">
                    height
                  </td>
                  <td class="border border-border px-4 py-2">
                    string
                  </td>
                  <td class="border border-border px-4 py-2">
                    '400px'
                  </td>
                  <td class="border border-border px-4 py-2">
                    容器高度
                  </td>
                </tr>
                <tr>
                  <td class="border border-border px-4 py-2 font-mono">
                    showStatusIndicator
                  </td>
                  <td class="border border-border px-4 py-2">
                    boolean
                  </td>
                  <td class="border border-border px-4 py-2">
                    false
                  </td>
                  <td class="border border-border px-4 py-2">
                    是否显示状态指示器（调试用）
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Events -->
        <div>
          <h3 class="text-lg font-semibold mb-3">
            Events
          </h3>
          <div class="overflow-x-auto">
            <table class="w-full border-collapse border border-border">
              <thead>
                <tr class="bg-muted">
                  <th class="border border-border px-4 py-2 text-left">
                    事件
                  </th>
                  <th class="border border-border px-4 py-2 text-left">
                    参数
                  </th>
                  <th class="border border-border px-4 py-2 text-left">
                    描述
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td class="border border-border px-4 py-2 font-mono">
                    loadSuccess
                  </td>
                  <td class="border border-border px-4 py-2">
                    (items: InfiniteScrollItem[], params: any)
                  </td>
                  <td class="border border-border px-4 py-2">
                    数据加载成功时触发
                  </td>
                </tr>
                <tr>
                  <td class="border border-border px-4 py-2 font-mono">
                    loadError
                  </td>
                  <td class="border border-border px-4 py-2">
                    (error: Error, params: any)
                  </td>
                  <td class="border border-border px-4 py-2">
                    数据加载失败时触发
                  </td>
                </tr>
                <tr>
                  <td class="border border-border px-4 py-2 font-mono">
                    loadComplete
                  </td>
                  <td class="border border-border px-4 py-2">
                    (totalItems: number)
                  </td>
                  <td class="border border-border px-4 py-2">
                    所有数据加载完成时触发
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Slots -->
        <div>
          <h3 class="text-lg font-semibold mb-3">
            Slots
          </h3>
          <div class="overflow-x-auto">
            <table class="w-full border-collapse border border-border">
              <thead>
                <tr class="bg-muted">
                  <th class="border border-border px-4 py-2 text-left">
                    插槽
                  </th>
                  <th class="border border-border px-4 py-2 text-left">
                    参数
                  </th>
                  <th class="border border-border px-4 py-2 text-left">
                    描述
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td class="border border-border px-4 py-2 font-mono">
                    default
                  </td>
                  <td class="border border-border px-4 py-2">
                    { items, loading, hasMore, error }
                  </td>
                  <td class="border border-border px-4 py-2">
                    自定义整个列表内容
                  </td>
                </tr>
                <tr>
                  <td class="border border-border px-4 py-2 font-mono">
                    item
                  </td>
                  <td class="border border-border px-4 py-2">
                    { item, index }
                  </td>
                  <td class="border border-border px-4 py-2">
                    自定义单个项目的显示
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Methods -->
        <div>
          <h3 class="text-lg font-semibold mb-3">
            Methods
          </h3>
          <div class="overflow-x-auto">
            <table class="w-full border-collapse border border-border">
              <thead>
                <tr class="bg-muted">
                  <th class="border border-border px-4 py-2 text-left">
                    方法
                  </th>
                  <th class="border border-border px-4 py-2 text-left">
                    参数
                  </th>
                  <th class="border border-border px-4 py-2 text-left">
                    描述
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td class="border border-border px-4 py-2 font-mono">
                    reset
                  </td>
                  <td class="border border-border px-4 py-2">
                    -
                  </td>
                  <td class="border border-border px-4 py-2">
                    重置组件状态，清空数据
                  </td>
                </tr>
                <tr>
                  <td class="border border-border px-4 py-2 font-mono">
                    loadMore
                  </td>
                  <td class="border border-border px-4 py-2">
                    -
                  </td>
                  <td class="border border-border px-4 py-2">
                    手动触发加载更多数据
                  </td>
                </tr>
                <tr>
                  <td class="border border-border px-4 py-2 font-mono">
                    updateParams
                  </td>
                  <td class="border border-border px-4 py-2">
                    (newParams: any)
                  </td>
                  <td class="border border-border px-4 py-2">
                    更新参数并重新加载第一页（用于 tab 切换、筛选条件变化等）
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
