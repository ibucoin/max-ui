<script setup lang="ts">
import CodePreview from '~/components/CodePreview.vue'
import Loading from '~/components/ui/loading/Loading.vue'
import { ref } from 'vue'

useHead({
  title: 'Loading - Max UI',
})

// 基础用法
const basicCode = `<script setup>
import Loading from '~/components/ui/loading/Loading.vue'
<` + `/script>

<template>
  <Loading state="loading" />
<` + `/template>`

// 不同类型
const typesCode = `<script setup>
import Loading from '~/components/ui/loading/Loading.vue'
<` + `/script>

<template>
  <div class="space-y-4">
    <!-- Spinner -->
    <Loading type="spinner" />
    
    <!-- Dots -->
    <Loading type="dots" />
    
    <!-- Pulse -->
    <Loading type="pulse" />
    
    <!-- Bars -->
    <Loading type="bars" />
  </div>
<` + `/template>`

// 不同尺寸
const sizesCode = `<script setup>
import Loading from '~/components/ui/loading/Loading.vue'
<` + `/script>

<template>
  <div class="flex items-center space-x-4">
    <Loading size="sm" />
    <Loading size="md" />
    <Loading size="lg" />
  </div>
<` + `/template>`

// 不同颜色
const colorsCode = `<script setup>
import Loading from '~/components/ui/loading/Loading.vue'
<` + `/script>

<template>
  <div class="flex items-center space-x-4">
    <Loading color="primary" />
    <Loading color="secondary" />
    <Loading color="muted" />
    <Loading color="destructive" />
  </div>
<` + `/template>`

// 带文本
const withTextCode = `<script setup>
import Loading from '~/components/ui/loading/Loading.vue'
<` + `/script>

<template>
  <div class="space-y-4">
    <Loading text="加载中..." :show-text="true" />
    <Loading text="正在处理..." :show-text="true" type="dots" />
    <Loading text="请稍候..." :show-text="true" type="pulse" />
  </div>
<` + `/template>`

// 不同状态
const statesCode = `<script setup>
import Loading from '~/components/ui/loading/Loading.vue'
<` + `/script>

<template>
  <div class="space-y-4">
    <!-- 加载中 -->
    <div class="p-4 bg-muted/30 rounded-lg border">
      <Loading state="loading" text="正在加载..." :show-text="true" />
    </div>
    
    <!-- 错误状态 -->
    <div class="p-4 bg-destructive/10 rounded-lg border border-destructive/20">
      <Loading state="error" text="加载失败" :show-text="true" />
    </div>
    
    <!-- 成功状态 -->
    <div class="p-4 bg-green-50 rounded-lg border border-green-200">
      <Loading state="success" text="加载完成" :show-text="true" />
    </div>
    
    <!-- 空状态 -->
    <div class="p-4 bg-muted/20 rounded-lg border">
      <Loading state="empty" text="暂无数据" :show-text="true" />
    </div>
  </div>
<` + `/template>`

// 自定义内容
const customContentCode = `<script setup>
import Loading from '~/components/ui/loading/Loading.vue'
<` + `/script>

<template>
  <div class="space-y-4">
    <!-- 简单自定义内容 -->
    <div class="p-4 bg-muted/30 rounded-lg border">
      <Loading 
        state="loading" 
        :show-custom-content="true"
      >
        <template #extra>
          <div class="text-xs text-muted-foreground">
            正在加载第 2 页数据...
          </div>
        </template>
      </Loading>
    </div>
    
    <!-- 复杂自定义内容 -->
    <div class="p-4 bg-destructive/10 rounded-lg border border-destructive/20">
      <Loading 
        state="error" 
        :show-custom-content="true"
      >
        <template #extra>
          <div class="text-xs text-muted-foreground mb-2">
            网络连接失败
          </div>
          <button class="px-3 py-1 text-xs bg-destructive text-destructive-foreground rounded">
            重试
          </button>
        </template>
      </Loading>
    </div>
  </div>
<` + `/template>`

// 实际使用场景
const realWorldCode = `<script setup>
import { ref } from 'vue'
import Loading from '~/components/ui/loading/Loading.vue'

const loading = ref(false)
const data = ref([])

async function fetchData() {
  loading.value = true
  try {
    // 模拟 API 调用
    await new Promise(resolve => setTimeout(resolve, 2000))
    data.value = ['数据1', '数据2', '数据3']
  } finally {
    loading.value = false
  }
}

fetchData()
<` + `/script>

<template>
  <div>
    <button @click="fetchData" :disabled="loading" class="px-4 py-2 bg-blue-500 text-white rounded">
      {{ loading ? '加载中...' : '获取数据' }}
    </button>
    
    <div v-if="loading" class="mt-4 p-4 bg-muted/30 rounded-lg border">
      <Loading 
        state="loading" 
        text="正在获取数据..." 
        :show-text="true" 
        :show-custom-content="true"
      >
        <template #extra>
          <div class="text-xs text-muted-foreground">
            请稍候，正在从服务器获取数据...
          </div>
        </template>
      </Loading>
    </div>
    
    <div v-else class="mt-4">
      <ul>
        <li v-for="item in data" :key="item">{{ item }}</li>
      </ul>
    </div>
  </div>
<` + `/template>`

// 演示数据
const demoLoading = ref(true)
const demoData = ref([])

async function fetchDemoData() {
  demoLoading.value = true
  try {
    await new Promise(resolve => setTimeout(resolve, 2000))
    demoData.value = ['项目 1', '项目 2', '项目 3', '项目 4']
  } finally {
    demoLoading.value = false
  }
}

// 页面加载时获取数据
onMounted(() => {
  fetchDemoData()
})
</script>

<template>
  <div class="space-y-8">
    <!-- 页面标题 -->
    <div class="space-y-2">
      <h1 class="text-3xl font-bold text-foreground">
        Loading
      </h1>
      <p class="text-lg text-muted-foreground">
        通用的加载组件，支持多种样式和尺寸，适用于各种加载场景。
      </p>
    </div>

    <!-- 基础用法 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        基础用法
      </h2>
      <p class="text-muted-foreground">
        最简单的加载组件用法。
      </p>

      <CodePreview :code="basicCode" title="基础用法">
        <Loading state="loading" />
      </CodePreview>
    </section>

    <!-- 不同类型 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        不同类型
      </h2>
      <p class="text-muted-foreground">
        支持多种加载动画类型。
      </p>

      <CodePreview :code="typesCode" title="不同类型">
        <div class="flex items-center space-x-8">
          <div class="text-center">
            <Loading type="spinner" />
            <p class="text-sm text-muted-foreground mt-2">Spinner</p>
          </div>
          <div class="text-center">
            <Loading type="dots" />
            <p class="text-sm text-muted-foreground mt-2">Dots</p>
          </div>
          <div class="text-center">
            <Loading type="pulse" />
            <p class="text-sm text-muted-foreground mt-2">Pulse</p>
          </div>
          <div class="text-center">
            <Loading type="bars" />
            <p class="text-sm text-muted-foreground mt-2">Bars</p>
          </div>
        </div>
      </CodePreview>
    </section>

    <!-- 不同尺寸 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        不同尺寸
      </h2>
      <p class="text-muted-foreground">
        支持三种尺寸：小、中、大。
      </p>

      <CodePreview :code="sizesCode" title="不同尺寸">
        <div class="flex items-center space-x-8">
          <div class="text-center">
            <Loading size="sm" />
            <p class="text-sm text-muted-foreground mt-2">Small</p>
          </div>
          <div class="text-center">
            <Loading size="md" />
            <p class="text-sm text-muted-foreground mt-2">Medium</p>
          </div>
          <div class="text-center">
            <Loading size="lg" />
            <p class="text-sm text-muted-foreground mt-2">Large</p>
          </div>
        </div>
      </CodePreview>
    </section>

    <!-- 不同颜色 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        不同颜色
      </h2>
      <p class="text-muted-foreground">
        支持多种颜色主题。
      </p>

      <CodePreview :code="colorsCode" title="不同颜色">
        <div class="flex items-center space-x-8">
          <div class="text-center">
            <Loading color="primary" />
            <p class="text-sm text-muted-foreground mt-2">Primary</p>
          </div>
          <div class="text-center">
            <Loading color="secondary" />
            <p class="text-sm text-muted-foreground mt-2">Secondary</p>
          </div>
          <div class="text-center">
            <Loading color="muted" />
            <p class="text-sm text-muted-foreground mt-2">Muted</p>
          </div>
          <div class="text-center">
            <Loading color="destructive" />
            <p class="text-sm text-muted-foreground mt-2">Destructive</p>
          </div>
        </div>
      </CodePreview>
    </section>

    <!-- 带文本 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        带文本
      </h2>
      <p class="text-muted-foreground">
        可以显示加载文本提示。
      </p>

      <CodePreview :code="withTextCode" title="带文本">
        <div class="space-y-4">
          <Loading text="加载中..." :show-text="true" />
          <Loading text="正在处理..." :show-text="true" type="dots" />
          <Loading text="请稍候..." :show-text="true" type="pulse" />
        </div>
      </CodePreview>
    </section>

    <!-- 不同状态 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        不同状态
      </h2>
      <p class="text-muted-foreground">
        支持多种状态：加载中、错误、成功、空数据。
      </p>

      <CodePreview :code="statesCode" title="不同状态">
        <div class="space-y-4">
          <!-- 加载中 -->
          <div class="p-4 bg-muted/30 rounded-lg border">
            <Loading state="loading" text="正在加载..." :show-text="true" />
          </div>
          
          <!-- 错误状态 -->
          <div class="p-4 bg-destructive/10 rounded-lg border border-destructive/20">
            <Loading state="error" text="加载失败" :show-text="true" />
          </div>
          
          <!-- 成功状态 -->
          <div class="p-4 bg-green-50 rounded-lg border border-green-200">
            <Loading state="success" text="加载完成" :show-text="true" />
          </div>
          
          <!-- 空状态 -->
          <div class="p-4 bg-muted/20 rounded-lg border">
            <Loading state="empty" text="暂无数据" :show-text="true" />
          </div>
        </div>
      </CodePreview>
    </section>

    <!-- 自定义内容 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        自定义内容
      </h2>
      <p class="text-muted-foreground">
        支持自定义内容插槽，可以添加额外的信息或操作按钮。
      </p>

      <CodePreview :code="customContentCode" title="自定义内容">
        <div class="space-y-4">
          <!-- 简单自定义内容 -->
          <div class="p-4 bg-muted/30 rounded-lg border">
            <Loading 
              state="loading" 
              :show-custom-content="true"
            >
              <template #extra>
                <div class="text-xs text-muted-foreground">
                  正在加载第 2 页数据...
                </div>
              </template>
            </Loading>
          </div>
          
          <!-- 复杂自定义内容 -->
          <div class="p-4 bg-destructive/10 rounded-lg border border-destructive/20">
            <Loading 
              state="error" 
              :show-custom-content="true"
            >
              <template #extra>
                <div class="text-xs text-muted-foreground mb-2">
                  网络连接失败
                </div>
                <button class="px-3 py-1 text-xs bg-destructive text-destructive-foreground rounded">
                  重试
                </button>
              </template>
            </Loading>
          </div>
        </div>
      </CodePreview>
    </section>

    <!-- 实际使用场景 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        实际使用场景
      </h2>
      <p class="text-muted-foreground">
        在真实场景中的使用示例。
      </p>

      <CodePreview :code="realWorldCode" title="实际使用场景">
        <div>
          <button 
            @click="fetchDemoData" 
            :disabled="demoLoading" 
            class="px-4 py-2 bg-blue-500 text-white rounded disabled:opacity-50"
          >
            {{ demoLoading ? '加载中...' : '获取数据' }}
          </button>
          
          <div v-if="demoLoading" class="mt-4 p-4 bg-muted/30 rounded-lg border">
            <Loading 
              state="loading" 
              text="正在获取数据..." 
              :show-text="true" 
              :show-custom-content="true"
            >
              <template #extra>
                <div class="text-xs text-muted-foreground">
                  请稍候，正在从服务器获取数据...
                </div>
              </template>
            </Loading>
          </div>
          
          <div v-else class="mt-4">
            <ul class="space-y-2">
              <li v-for="item in demoData" :key="item" class="p-2 bg-gray-100 rounded">
                {{ item }}
              </li>
            </ul>
          </div>
        </div>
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
                    state
                  </td>
                  <td class="border border-border px-4 py-2">
                    'loading' | 'error' | 'success' | 'empty'
                  </td>
                  <td class="border border-border px-4 py-2">
                    'loading'
                  </td>
                  <td class="border border-border px-4 py-2">
                    组件状态类型
                  </td>
                </tr>
                <tr>
                  <td class="border border-border px-4 py-2 font-mono">
                    size
                  </td>
                  <td class="border border-border px-4 py-2">
                    'sm' | 'md' | 'lg'
                  </td>
                  <td class="border border-border px-4 py-2">
                    'md'
                  </td>
                  <td class="border border-border px-4 py-2">
                    加载组件尺寸
                  </td>
                </tr>
                <tr>
                  <td class="border border-border px-4 py-2 font-mono">
                    type
                  </td>
                  <td class="border border-border px-4 py-2">
                    'spinner' | 'dots' | 'pulse' | 'bars'
                  </td>
                  <td class="border border-border px-4 py-2">
                    'spinner'
                  </td>
                  <td class="border border-border px-4 py-2">
                    加载动画类型
                  </td>
                </tr>
                <tr>
                  <td class="border border-border px-4 py-2 font-mono">
                    color
                  </td>
                  <td class="border border-border px-4 py-2">
                    'primary' | 'secondary' | 'muted' | 'destructive' | 'white' | 'black'
                  </td>
                  <td class="border border-border px-4 py-2">
                    'primary'
                  </td>
                  <td class="border border-border px-4 py-2">
                    加载组件颜色
                  </td>
                </tr>
                <tr>
                  <td class="border border-border px-4 py-2 font-mono">
                    text
                  </td>
                  <td class="border border-border px-4 py-2">
                    string
                  </td>
                  <td class="border border-border px-4 py-2">
                    -
                  </td>
                  <td class="border border-border px-4 py-2">
                    加载文本
                  </td>
                </tr>
                <tr>
                  <td class="border border-border px-4 py-2 font-mono">
                    showText
                  </td>
                  <td class="border border-border px-4 py-2">
                    boolean
                  </td>
                  <td class="border border-border px-4 py-2">
                    false
                  </td>
                  <td class="border border-border px-4 py-2">
                    是否显示文本
                  </td>
                </tr>
                <tr>
                  <td class="border border-border px-4 py-2 font-mono">
                    showCustomContent
                  </td>
                  <td class="border border-border px-4 py-2">
                    boolean
                  </td>
                  <td class="border border-border px-4 py-2">
                    false
                  </td>
                  <td class="border border-border px-4 py-2">
                    是否显示自定义内容插槽
                  </td>
                </tr>
                <tr>
                  <td class="border border-border px-4 py-2 font-mono">
                    center
                  </td>
                  <td class="border border-border px-4 py-2">
                    boolean
                  </td>
                  <td class="border border-border px-4 py-2">
                    true
                  </td>
                  <td class="border border-border px-4 py-2">
                    是否居中显示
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
                    插槽名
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
                    { state, size, color }
                  </td>
                  <td class="border border-border px-4 py-2">
                    自定义内容插槽（当 showCustomContent 为 true 时）
                  </td>
                </tr>
                <tr>
                  <td class="border border-border px-4 py-2 font-mono">
                    extra
                  </td>
                  <td class="border border-border px-4 py-2">
                    { state, size, color }
                  </td>
                  <td class="border border-border px-4 py-2">
                    额外内容插槽，用于添加额外的信息或操作按钮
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
