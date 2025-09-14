<script setup lang="ts">
import { ref } from 'vue'
import { Panel } from '~/components/ui/panel'

useHead({
  title: 'Panel - Max UI',
})

// 基础用法
const activePanel = ref('overview')
const basicItems = [
  { value: 'overview', label: '概览' },
  { value: 'details', label: '详情' },
  { value: 'settings', label: '设置' },
]

// 底部横条样式
const activeUnderlinePanel = ref('home')
const underlineItems = [
  { value: 'home', label: '首页' },
  { value: 'about', label: '关于' },
  { value: 'contact', label: '联系' },
]

// 药丸样式
const activePillsPanel = ref('dashboard')
const pillsItems = [
  { value: 'dashboard', label: '仪表板' },
  { value: 'analytics', label: '分析' },
  { value: 'reports', label: '报告' },
]

// 垂直布局
const activeVerticalPanel = ref('profile')
const verticalItems = [
  { value: 'profile', label: '个人资料' },
  { value: 'account', label: '账户设置' },
  { value: 'billing', label: '账单' },
  { value: 'notifications', label: '通知' },
]

// 禁用状态
const activeDisabledPanel = ref('active')
const disabledItems = [
  { value: 'active', label: '活跃' },
  { value: 'inactive', label: '非活跃', disabled: true },
  { value: 'pending', label: '待处理' },
]

// 代码示例
const basicCode = `<script setup>
import { ref } from 'vue'
import { Panel } from '~/components/ui/panel'

const activePanel = ref('overview')
const items = [
  { value: 'overview', label: '概览' },
  { value: 'details', label: '详情' },
  { value: 'settings', label: '设置' },
]
<` + `/script>

<template>
  <!-- 默认使用 underline 样式 -->
  <Panel v-model="activePanel" :items="items" class="w-full max-w-2xl">
    <template #default="{ activePanel }">
      <div v-if="activePanel === 'overview'" class="space-y-4">
        <h3 class="text-lg font-semibold">概览</h3>
        <p class="text-muted-foreground">这里是概览内容...</p>
      </div>
      <div v-if="activePanel === 'details'" class="space-y-4">
        <h3 class="text-lg font-semibold">详情</h3>
        <p class="text-muted-foreground">这里是详情内容...</p>
      </div>
      <div v-if="activePanel === 'settings'" class="space-y-4">
        <h3 class="text-lg font-semibold">设置</h3>
        <p class="text-muted-foreground">这里是设置内容...</p>
      </div>
    </template>
  </Panel>
<` + `/template>`

const defaultCode = `<script setup>
import { ref } from 'vue'
import { Panel } from '~/components/ui/panel'

const activePanel = ref('home')
const items = [
  { value: 'home', label: '首页' },
  { value: 'about', label: '关于' },
  { value: 'contact', label: '联系' },
]
<` + `/script>

<template>
  <Panel v-model="activePanel" :items="items" variant="default" class="w-full max-w-2xl">
    <template #default="{ activePanel }">
      <div v-if="activePanel === 'home'" class="space-y-4">
        <h3 class="text-lg font-semibold">首页内容</h3>
        <p class="text-muted-foreground">欢迎来到首页...</p>
      </div>
      <div v-if="activePanel === 'about'" class="space-y-4">
        <h3 class="text-lg font-semibold">关于我们</h3>
        <p class="text-muted-foreground">了解更多关于我们的信息...</p>
      </div>
      <div v-if="activePanel === 'contact'" class="space-y-4">
        <h3 class="text-lg font-semibold">联系我们</h3>
        <p class="text-muted-foreground">通过以下方式联系我们...</p>
      </div>
    </template>
  </Panel>
<` + `/template>`

const pillsCode = `<script setup>
import { ref } from 'vue'
import { Panel } from '~/components/ui/panel'

const activePanel = ref('dashboard')
const items = [
  { value: 'dashboard', label: '仪表板' },
  { value: 'analytics', label: '分析' },
  { value: 'reports', label: '报告' },
]
<` + `/script>

<template>
  <Panel v-model="activePanel" :items="items" variant="pills" class="w-full max-w-2xl">
    <template #default="{ activePanel }">
      <div v-if="activePanel === 'dashboard'" class="space-y-4">
        <h3 class="text-lg font-semibold">仪表板</h3>
        <p class="text-muted-foreground">查看您的数据概览...</p>
      </div>
      <div v-if="activePanel === 'analytics'" class="space-y-4">
        <h3 class="text-lg font-semibold">数据分析</h3>
        <p class="text-muted-foreground">深入分析您的数据...</p>
      </div>
      <div v-if="activePanel === 'reports'" class="space-y-4">
        <h3 class="text-lg font-semibold">报告</h3>
        <p class="text-muted-foreground">生成和查看报告...</p>
      </div>
    </template>
  </Panel>
<` + `/template>`

const verticalCode = `<script setup>
import { ref } from 'vue'
import { Panel } from '~/components/ui/panel'

const activePanel = ref('profile')
const items = [
  { value: 'profile', label: '个人资料' },
  { value: 'account', label: '账户设置' },
  { value: 'billing', label: '账单' },
  { value: 'notifications', label: '通知' },
]
<` + `/script>

<template>
  <Panel v-model="activePanel" :items="items" orientation="vertical" class="w-full max-w-4xl h-96">
    <template #default="{ activePanel }">
      <div v-if="activePanel === 'profile'" class="space-y-4">
        <h3 class="text-lg font-semibold">个人资料</h3>
        <p class="text-muted-foreground">管理您的个人信息...</p>
      </div>
      <div v-if="activePanel === 'account'" class="space-y-4">
        <h3 class="text-lg font-semibold">账户设置</h3>
        <p class="text-muted-foreground">配置您的账户设置...</p>
      </div>
      <div v-if="activePanel === 'billing'" class="space-y-4">
        <h3 class="text-lg font-semibold">账单管理</h3>
        <p class="text-muted-foreground">查看和管理您的账单...</p>
      </div>
      <div v-if="activePanel === 'notifications'" class="space-y-4">
        <h3 class="text-lg font-semibold">通知设置</h3>
        <p class="text-muted-foreground">配置您的通知偏好...</p>
      </div>
    </template>
  </Panel>
<` + `/template>`

const disabledCode = `<script setup>
import { ref } from 'vue'
import { Panel } from '~/components/ui/panel'

const activePanel = ref('active')
const items = [
  { value: 'active', label: '活跃' },
  { value: 'inactive', label: '非活跃', disabled: true },
  { value: 'pending', label: '待处理' },
]
<` + `/script>

<template>
  <Panel v-model="activePanel" :items="items" class="w-full max-w-2xl">
    <template #default="{ activePanel }">
      <div v-if="activePanel === 'active'" class="space-y-4">
        <h3 class="text-lg font-semibold">活跃状态</h3>
        <p class="text-muted-foreground">当前状态为活跃...</p>
      </div>
      <div v-if="activePanel === 'pending'" class="space-y-4">
        <h3 class="text-lg font-semibold">待处理</h3>
        <p class="text-muted-foreground">等待处理中...</p>
      </div>
    </template>
  </Panel>
<` + `/template>`
</script>

<template>
  <div class="space-y-8">
    <!-- 页面标题 -->
    <div class="space-y-2">
      <h1 class="text-3xl font-bold text-foreground">
        Panel
      </h1>
      <p class="text-lg text-muted-foreground">
        面板组件，提供标签页式的界面切换，适合组织相关内容。
      </p>
    </div>

    <!-- 基础用法 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        基础用法
      </h2>
      <p class="text-muted-foreground">
        最简单的面板用法，默认使用 underline 样式。
      </p>
      
      <div class="border border-border rounded-lg p-6">
        <Panel v-model="activePanel" :items="basicItems" class="w-full max-w-2xl">
          <template #default="{ activePanel }">
            <div v-if="activePanel === 'overview'" class="space-y-4">
              <h3 class="text-lg font-semibold">概览</h3>
              <p class="text-muted-foreground">
                这里是概览内容，可以展示重要的统计信息和快速操作。
              </p>
              <div class="grid grid-cols-3 gap-4">
                <div class="p-4 bg-muted rounded-lg text-center">
                  <div class="text-2xl font-bold">1,234</div>
                  <div class="text-sm text-muted-foreground">总用户</div>
                </div>
                <div class="p-4 bg-muted rounded-lg text-center">
                  <div class="text-2xl font-bold">567</div>
                  <div class="text-sm text-muted-foreground">活跃用户</div>
                </div>
                <div class="p-4 bg-muted rounded-lg text-center">
                  <div class="text-2xl font-bold">89</div>
                  <div class="text-sm text-muted-foreground">新用户</div>
                </div>
              </div>
            </div>
            <div v-if="activePanel === 'details'" class="space-y-4">
              <h3 class="text-lg font-semibold">详情</h3>
              <p class="text-muted-foreground">
                这里是详情内容，可以展示更详细的信息和操作选项。
              </p>
              <div class="space-y-3">
                <div class="flex justify-between items-center p-3 bg-muted rounded-lg">
                  <span class="font-medium">用户名</span>
                  <span class="text-muted-foreground">admin</span>
                </div>
                <div class="flex justify-between items-center p-3 bg-muted rounded-lg">
                  <span class="font-medium">邮箱</span>
                  <span class="text-muted-foreground">admin@example.com</span>
                </div>
                <div class="flex justify-between items-center p-3 bg-muted rounded-lg">
                  <span class="font-medium">注册时间</span>
                  <span class="text-muted-foreground">2024-01-01</span>
                </div>
              </div>
            </div>
            <div v-if="activePanel === 'settings'" class="space-y-4">
              <h3 class="text-lg font-semibold">设置</h3>
              <p class="text-muted-foreground">
                这里是设置内容，可以配置各种选项和偏好。
              </p>
              <div class="space-y-4">
                <div class="flex items-center justify-between">
                  <div>
                    <div class="font-medium">邮件通知</div>
                    <div class="text-sm text-muted-foreground">接收邮件通知</div>
                  </div>
                  <div class="w-12 h-6 bg-primary rounded-full relative">
                    <div class="w-5 h-5 bg-white rounded-full absolute top-0.5 right-0.5"></div>
                  </div>
                </div>
                <div class="flex items-center justify-between">
                  <div>
                    <div class="font-medium">推送通知</div>
                    <div class="text-sm text-muted-foreground">接收推送通知</div>
                  </div>
                  <div class="w-12 h-6 bg-muted rounded-full relative">
                    <div class="w-5 h-5 bg-white rounded-full absolute top-0.5 left-0.5"></div>
                  </div>
                </div>
              </div>
            </div>
          </template>
        </Panel>
      </div>
    </section>

    <!-- 默认样式 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        默认样式
      </h2>
      <p class="text-muted-foreground">
        使用 <code class="px-1 py-0.5 bg-muted rounded">variant="default"</code> 启用默认样式。
      </p>
      
      <div class="border border-border rounded-lg p-6">
        <Panel v-model="activeUnderlinePanel" :items="underlineItems" variant="default" class="w-full max-w-2xl">
          <template #default="{ activePanel }">
            <div v-if="activePanel === 'home'" class="space-y-4">
              <h3 class="text-lg font-semibold">首页内容</h3>
              <p class="text-muted-foreground">欢迎来到我们的网站首页...</p>
            </div>
            <div v-if="activePanel === 'about'" class="space-y-4">
              <h3 class="text-lg font-semibold">关于我们</h3>
              <p class="text-muted-foreground">了解更多关于我们的信息...</p>
            </div>
            <div v-if="activePanel === 'contact'" class="space-y-4">
              <h3 class="text-lg font-semibold">联系我们</h3>
              <p class="text-muted-foreground">通过以下方式联系我们...</p>
            </div>
          </template>
        </Panel>
      </div>
    </section>

    <!-- 药丸样式 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        药丸样式
      </h2>
      <p class="text-muted-foreground">
        使用 <code class="px-1 py-0.5 bg-muted rounded">variant="pills"</code> 启用药丸样式。
      </p>
      
      <div class="border border-border rounded-lg p-6">
        <Panel v-model="activePillsPanel" :items="pillsItems" variant="pills" class="w-full max-w-2xl">
          <template #default="{ activePanel }">
            <div v-if="activePanel === 'dashboard'" class="space-y-3">
              <h3 class="text-lg font-semibold">仪表板</h3>
              <p class="text-muted-foreground">查看您的数据概览...</p>
              <div class="grid grid-cols-2 gap-3">
                <div class="p-3 bg-muted rounded-lg text-center">
                  <div class="text-lg font-bold">1,234</div>
                  <div class="text-xs text-muted-foreground">总用户</div>
                </div>
                <div class="p-3 bg-muted rounded-lg text-center">
                  <div class="text-lg font-bold">567</div>
                  <div class="text-xs text-muted-foreground">活跃用户</div>
                </div>
              </div>
            </div>
            <div v-if="activePanel === 'analytics'" class="space-y-3">
              <h3 class="text-lg font-semibold">数据分析</h3>
              <p class="text-muted-foreground">深入分析您的数据...</p>
              <div class="space-y-2">
                <div class="flex justify-between items-center p-2 bg-muted rounded">
                  <span class="text-sm">页面访问量</span>
                  <span class="text-sm font-medium">+12.5%</span>
                </div>
                <div class="flex justify-between items-center p-2 bg-muted rounded">
                  <span class="text-sm">用户留存率</span>
                  <span class="text-sm font-medium">+8.3%</span>
                </div>
              </div>
            </div>
            <div v-if="activePanel === 'reports'" class="space-y-3">
              <h3 class="text-lg font-semibold">报告</h3>
              <p class="text-muted-foreground">生成和查看报告...</p>
              <div class="space-y-2">
                <div class="p-2 bg-muted rounded text-sm">
                  📊 月度报告 - 2024年1月
                </div>
                <div class="p-2 bg-muted rounded text-sm">
                  📈 用户增长报告
                </div>
              </div>
            </div>
          </template>
        </Panel>
      </div>
    </section>

    <!-- 垂直布局 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        垂直布局
      </h2>
      <p class="text-muted-foreground">
        使用 <code class="px-1 py-0.5 bg-muted rounded">orientation="vertical"</code> 启用垂直布局。
      </p>
      
      <div class="border border-border rounded-lg p-6">
        <Panel v-model="activeVerticalPanel" :items="verticalItems" orientation="vertical" class="w-full max-w-4xl h-96">
          <template #default="{ activePanel }">
            <div v-if="activePanel === 'profile'" class="space-y-4">
              <h3 class="text-lg font-semibold">个人资料</h3>
              <p class="text-muted-foreground">管理您的个人信息...</p>
            </div>
            <div v-if="activePanel === 'account'" class="space-y-4">
              <h3 class="text-lg font-semibold">账户设置</h3>
              <p class="text-muted-foreground">配置您的账户设置...</p>
            </div>
            <div v-if="activePanel === 'billing'" class="space-y-4">
              <h3 class="text-lg font-semibold">账单管理</h3>
              <p class="text-muted-foreground">查看和管理您的账单...</p>
            </div>
            <div v-if="activePanel === 'notifications'" class="space-y-4">
              <h3 class="text-lg font-semibold">通知设置</h3>
              <p class="text-muted-foreground">配置您的通知偏好...</p>
            </div>
          </template>
        </Panel>
      </div>
    </section>

    <!-- 禁用状态 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        禁用状态
      </h2>
      <p class="text-muted-foreground">
        可以通过 <code class="px-1 py-0.5 bg-muted rounded">disabled: true</code> 禁用特定面板。
      </p>
      
      <div class="border border-border rounded-lg p-6">
        <Panel v-model="activeDisabledPanel" :items="disabledItems" class="w-full max-w-2xl">
          <template #default="{ activePanel }">
            <div v-if="activePanel === 'active'" class="space-y-4">
              <h3 class="text-lg font-semibold">活跃状态</h3>
              <p class="text-muted-foreground">当前状态为活跃...</p>
            </div>
            <div v-if="activePanel === 'pending'" class="space-y-4">
              <h3 class="text-lg font-semibold">待处理</h3>
              <p class="text-muted-foreground">等待处理中...</p>
            </div>
          </template>
        </Panel>
      </div>
    </section>

    <!-- API 文档 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        API 文档
      </h2>
      
      <div class="space-y-6">
        <!-- Props -->
        <div>
          <h3 class="text-lg font-semibold mb-3">Props</h3>
          <div class="overflow-x-auto">
            <table class="w-full border-collapse border border-border">
              <thead>
                <tr class="bg-muted">
                  <th class="border border-border px-4 py-2 text-left">属性</th>
                  <th class="border border-border px-4 py-2 text-left">类型</th>
                  <th class="border border-border px-4 py-2 text-left">默认值</th>
                  <th class="border border-border px-4 py-2 text-left">描述</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td class="border border-border px-4 py-2 font-mono">modelValue</td>
                  <td class="border border-border px-4 py-2">string</td>
                  <td class="border border-border px-4 py-2">''</td>
                  <td class="border border-border px-4 py-2">当前激活的面板值</td>
                </tr>
                <tr>
                  <td class="border border-border px-4 py-2 font-mono">items</td>
                  <td class="border border-border px-4 py-2">PanelItem[]</td>
                  <td class="border border-border px-4 py-2">-</td>
                  <td class="border border-border px-4 py-2">面板项数组</td>
                </tr>
                <tr>
                  <td class="border border-border px-4 py-2 font-mono">orientation</td>
                  <td class="border border-border px-4 py-2">'horizontal' | 'vertical'</td>
                  <td class="border border-border px-4 py-2">'horizontal'</td>
                  <td class="border border-border px-4 py-2">面板方向</td>
                </tr>
                <tr>
                  <td class="border border-border px-4 py-2 font-mono">variant</td>
                  <td class="border border-border px-4 py-2">'default' | 'underline' | 'pills'</td>
                  <td class="border border-border px-4 py-2">'underline'</td>
                  <td class="border border-border px-4 py-2">面板样式变体</td>
                </tr>
                <tr>
                  <td class="border border-border px-4 py-2 font-mono">class</td>
                  <td class="border border-border px-4 py-2">string</td>
                  <td class="border border-border px-4 py-2">''</td>
                  <td class="border border-border px-4 py-2">自定义 CSS 类</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Events -->
        <div>
          <h3 class="text-lg font-semibold mb-3">Events</h3>
          <div class="overflow-x-auto">
            <table class="w-full border-collapse border border-border">
              <thead>
                <tr class="bg-muted">
                  <th class="border border-border px-4 py-2 text-left">事件</th>
                  <th class="border border-border px-4 py-2 text-left">参数</th>
                  <th class="border border-border px-4 py-2 text-left">描述</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td class="border border-border px-4 py-2 font-mono">update:modelValue</td>
                  <td class="border border-border px-4 py-2">string</td>
                  <td class="border border-border px-4 py-2">面板值变化时触发</td>
                </tr>
                <tr>
                  <td class="border border-border px-4 py-2 font-mono">change</td>
                  <td class="border border-border px-4 py-2">string</td>
                  <td class="border border-border px-4 py-2">面板切换时触发</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Slots -->
        <div>
          <h3 class="text-lg font-semibold mb-3">Slots</h3>
          <div class="overflow-x-auto">
            <table class="w-full border-collapse border border-border">
              <thead>
                <tr class="bg-muted">
                  <th class="border border-border px-4 py-2 text-left">插槽</th>
                  <th class="border border-border px-4 py-2 text-left">参数</th>
                  <th class="border border-border px-4 py-2 text-left">描述</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td class="border border-border px-4 py-2 font-mono">default</td>
                  <td class="border border-border px-4 py-2">{ activePanel: string }</td>
                  <td class="border border-border px-4 py-2">面板内容</td>
                </tr>
                <tr>
                  <td class="border border-border px-4 py-2 font-mono">trigger</td>
                  <td class="border border-border px-4 py-2">{ item: PanelItem, isActive: boolean, isDisabled: boolean }</td>
                  <td class="border border-border px-4 py-2">自定义面板触发器</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
