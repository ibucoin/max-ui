<script setup lang="ts">
import CodePreview from '@/components/CodePreview.vue'

definePageMeta({
  layout: 'demo'
})

useHead({
  title: 'Dashboard - Max UI Templates',
})

// 代码示例
const basicDashboardCode = `<script setup>
// Dashboard 组件即将推出
// 将包含侧边栏、顶部导航、数据卡片、图表等组件
<` + `/script>

<template>
  <div class="min-h-screen bg-gray-50">
    <!-- 顶部导航栏 -->
    <header class="bg-white shadow-sm border-b">
      <div class="px-6 py-4">
        <div class="flex items-center justify-between">
          <h1 class="text-xl font-semibold">Dashboard</h1>
          <div class="flex items-center space-x-4">
            <span class="text-sm text-gray-600">Welcome back, User!</span>
          </div>
        </div>
      </div>
    </header>

    <!-- 主要内容区域 -->
    <div class="flex">
      <!-- 侧边栏 -->
      <aside class="w-64 bg-white shadow-sm min-h-screen">
        <nav class="p-4">
          <ul class="space-y-2">
            <li><a href="#" class="block px-3 py-2 rounded bg-blue-50 text-blue-700">概览</a></li>
            <li><a href="#" class="block px-3 py-2 rounded hover:bg-gray-50">分析</a></li>
            <li><a href="#" class="block px-3 py-2 rounded hover:bg-gray-50">用户</a></li>
            <li><a href="#" class="block px-3 py-2 rounded hover:bg-gray-50">设置</a></li>
          </ul>
        </nav>
      </aside>

      <!-- 主内容 -->
      <main class="flex-1 p-6">
        <!-- 数据卡片 -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <div class="bg-white p-6 rounded-lg shadow-sm">
            <h3 class="text-sm font-medium text-gray-600">总用户</h3>
            <p class="text-2xl font-bold text-gray-900">12,345</p>
          </div>
          <div class="bg-white p-6 rounded-lg shadow-sm">
            <h3 class="text-sm font-medium text-gray-600">活跃用户</h3>
            <p class="text-2xl font-bold text-gray-900">8,901</p>
          </div>
          <div class="bg-white p-6 rounded-lg shadow-sm">
            <h3 class="text-sm font-medium text-gray-600">收入</h3>
            <p class="text-2xl font-bold text-gray-900">¥234,567</p>
          </div>
          <div class="bg-white p-6 rounded-lg shadow-sm">
            <h3 class="text-sm font-medium text-gray-600">转化率</h3>
            <p class="text-2xl font-bold text-gray-900">12.3%</p>
          </div>
        </div>

        <!-- 图表区域 -->
        <div class="bg-white p-6 rounded-lg shadow-sm">
          <h3 class="text-lg font-semibold mb-4">数据趋势</h3>
          <div class="h-64 bg-gray-100 rounded flex items-center justify-center">
            <p class="text-gray-500">图表组件即将推出</p>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>`
</script>

<template>
  <div class="space-y-8">
    <!-- 页面标题 -->
    <div class="space-y-2">
      <h1 class="text-3xl font-bold text-foreground">
        Dashboard Template
      </h1>
      <p class="text-lg text-muted-foreground">
        仪表板页面模板，包含侧边栏导航、数据卡片和图表展示区域。
      </p>
    </div>

    <!-- 开发中提示 -->
    <section class="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
      <div class="flex items-start space-x-3">
        <div class="text-yellow-600 text-xl">🚧</div>
        <div>
          <h3 class="text-lg font-semibold text-yellow-800 mb-2">
            Dashboard 模板开发中
          </h3>
          <p class="text-yellow-700 mb-4">
            我们正在开发完整的Dashboard模板，将包含以下组件：
          </p>
          <ul class="text-sm text-yellow-700 space-y-1">
            <li>• 响应式侧边栏导航</li>
            <li>• 数据统计卡片组件</li>
            <li>• 图表展示组件</li>
            <li>• 数据表格组件</li>
            <li>• 用户管理界面</li>
            <li>• 设置页面</li>
          </ul>
        </div>
      </div>
    </section>

    <!-- 预览示例 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        预览示例
      </h2>
      <p class="text-muted-foreground">
        基础的Dashboard布局结构预览。
      </p>

      <CodePreview :code="basicDashboardCode" title="Dashboard 预览">
        <div class="border border-border rounded-lg overflow-hidden">
          <div class="min-h-96 bg-gray-50">
            <!-- 顶部导航栏 -->
            <header class="bg-white shadow-sm border-b">
              <div class="px-6 py-4">
                <div class="flex items-center justify-between">
                  <h1 class="text-xl font-semibold">Dashboard</h1>
                  <div class="flex items-center space-x-4">
                    <span class="text-sm text-gray-600">Welcome back, User!</span>
                  </div>
                </div>
              </div>
            </header>

            <!-- 主要内容区域 -->
            <div class="flex">
              <!-- 侧边栏 -->
              <aside class="w-48 bg-white shadow-sm min-h-80">
                <nav class="p-4">
                  <ul class="space-y-2">
                    <li><a href="#" class="block px-3 py-2 rounded bg-blue-50 text-blue-700 text-sm">概览</a></li>
                    <li><a href="#" class="block px-3 py-2 rounded hover:bg-gray-50 text-sm">分析</a></li>
                    <li><a href="#" class="block px-3 py-2 rounded hover:bg-gray-50 text-sm">用户</a></li>
                    <li><a href="#" class="block px-3 py-2 rounded hover:bg-gray-50 text-sm">设置</a></li>
                  </ul>
                </nav>
              </aside>

              <!-- 主内容 -->
              <main class="flex-1 p-4">
                <!-- 数据卡片 -->
                <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                  <div class="bg-white p-4 rounded-lg shadow-sm">
                    <h3 class="text-xs font-medium text-gray-600">总用户</h3>
                    <p class="text-lg font-bold text-gray-900">12,345</p>
                  </div>
                  <div class="bg-white p-4 rounded-lg shadow-sm">
                    <h3 class="text-xs font-medium text-gray-600">活跃用户</h3>
                    <p class="text-lg font-bold text-gray-900">8,901</p>
                  </div>
                  <div class="bg-white p-4 rounded-lg shadow-sm">
                    <h3 class="text-xs font-medium text-gray-600">收入</h3>
                    <p class="text-lg font-bold text-gray-900">¥234,567</p>
                  </div>
                  <div class="bg-white p-4 rounded-lg shadow-sm">
                    <h3 class="text-xs font-medium text-gray-600">转化率</h3>
                    <p class="text-lg font-bold text-gray-900">12.3%</p>
                  </div>
                </div>

                <!-- 图表区域 -->
                <div class="bg-white p-4 rounded-lg shadow-sm">
                  <h3 class="text-sm font-semibold mb-3">数据趋势</h3>
                  <div class="h-32 bg-gray-100 rounded flex items-center justify-center">
                    <p class="text-gray-500 text-sm">图表组件即将推出</p>
                  </div>
                </div>
              </main>
            </div>
          </div>
        </div>
      </CodePreview>
    </section>

    <!-- 计划功能 -->
    <section class="bg-blue-50 rounded-lg p-6">
      <h2 class="text-xl font-semibold text-gray-900 mb-4">
        计划功能
      </h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 class="text-lg font-medium text-gray-800 mb-2">核心组件</h3>
          <ul class="text-sm text-gray-700 space-y-1">
            <li>✅ 基础布局结构</li>
            <li>🔄 侧边栏导航组件</li>
            <li>🔄 数据卡片组件</li>
            <li>⏳ 图表组件集成</li>
            <li>⏳ 数据表格组件</li>
          </ul>
        </div>
        <div>
          <h3 class="text-lg font-medium text-gray-800 mb-2">高级功能</h3>
          <ul class="text-sm text-gray-700 space-y-1">
            <li>⏳ 实时数据更新</li>
            <li>⏳ 主题切换</li>
            <li>⏳ 响应式设计</li>
            <li>⏳ 权限管理</li>
            <li>⏳ 多语言支持</li>
          </ul>
        </div>
      </div>
      <div class="mt-4 text-xs text-gray-600">
        <p>✅ 已完成 | 🔄 开发中 | ⏳ 计划中</p>
      </div>
    </section>
  </div>
</template>
