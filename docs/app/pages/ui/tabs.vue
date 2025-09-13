<script setup>
import { ref } from 'vue'
import { Tabs } from '@/components/ui/tabs'
import CodePreview from '@/components/CodePreview.vue'

useHead({
  title: 'Tabs - Max UI',
})

const activeTab = ref('account')
const activeVerticalTab = ref('profile')
const activeStaticTab = ref('static1')
const activeCallbackTab = ref('users')
const activeUnderlineTab = ref('home')
const activeCustomTab = ref('custom1')
const activeScrollableTab = ref('tab1')
const activeMobileTab = ref('home')
const currentData = ref(null)
const isLoading = ref(false)

const basicTabs = [
  { value: 'account', label: 'Account' },
  { value: 'password', label: 'Password' },
]

const verticalTabs = [
  { value: 'profile', label: 'Profile' },
  { value: 'settings', label: 'Settings' },
  { value: 'help', label: 'Help' },
]

const disabledTabs = [
  { value: 'first', label: 'First' },
  { value: 'second', label: 'Second (Disabled)', disabled: true },
  { value: 'third', label: 'Third' },
]


const staticTabs = [
  { value: 'static1', label: '静态内容1' },
  { value: 'static2', label: '静态内容2' },
  { value: 'static3', label: '静态内容3' },
]

const callbackTabs = [
  { value: 'users', label: '用户管理' },
  { value: 'orders', label: '订单管理' },
  { value: 'products', label: '商品管理' },
]

const underlineTabs = [
  { value: 'home', label: '首页' },
  { value: 'about', label: '关于' },
  { value: 'contact', label: '联系' },
]

const scrollableTabs = [
  { value: 'tab1', label: '标签1' },
  { value: 'tab2', label: '标签2' },
  { value: 'tab3', label: '标签3' },
  { value: 'tab4', label: '标签4' },
  { value: 'tab5', label: '标签5' },
  { value: 'tab6', label: '标签6' },
  { value: 'tab7', label: '标签7' },
  { value: 'tab8', label: '标签8' },
  { value: 'tab9', label: '标签9' },
  { value: 'tab10', label: '标签10' },
]

const mobileTabs = [
  { value: 'home', label: '首页' },
  { value: 'profile', label: '我的' },
]


// 模拟异步数据获取
async function fetchUsersData() {
  console.log('调用用户数据API...')
  // 模拟网络延迟
  await new Promise(resolve => setTimeout(resolve, 1500))
  currentData.value = {
    type: 'users',
    count: Math.floor(Math.random() * 1000) + 100,
    timestamp: new Date().toLocaleTimeString(),
    data: ['张三', '李四', '王五', '赵六']
  }
}

async function fetchOrdersData() {
  console.log('调用订单数据API...')
  // 模拟网络延迟
  await new Promise(resolve => setTimeout(resolve, 2000))
  currentData.value = {
    type: 'orders',
    count: Math.floor(Math.random() * 500) + 50,
    timestamp: new Date().toLocaleTimeString(),
    data: ['订单001', '订单002', '订单003', '订单004']
  }
}

async function fetchProductsData() {
  console.log('调用商品数据API...')
  // 模拟网络延迟
  await new Promise(resolve => setTimeout(resolve, 1000))
  currentData.value = {
    type: 'products',
    count: Math.floor(Math.random() * 200) + 20,
    timestamp: new Date().toLocaleTimeString(),
    data: ['商品A', '商品B', '商品C', '商品D']
  }
}

// 异步标签切换回调函数
async function handleTabChange(tabValue) {
  console.log(`标签切换到: ${tabValue}`)
  // 立即清空当前数据，显示 loading
  currentData.value = null
  isLoading.value = true
  
  try {
    switch (tabValue) {
      case 'users':
        await fetchUsersData()
        break
      case 'orders':
        await fetchOrdersData()
        break
      case 'products':
        await fetchProductsData()
        break
      default:
        console.log('未知的标签值')
    }
  } finally {
    isLoading.value = false
  }
}

// 初始化数据
fetchUsersData()

const basicCode = `<script setup>
import { ref } from 'vue'
import { Tabs } from '@/components/ui/tabs'

const activeTab = ref('account')
const tabs = [
  { value: 'account', label: 'Account' },
  { value: 'password', label: 'Password' },
]
<` + `/script>

<template>
  <Tabs v-model="activeTab" :tabs="tabs" class="w-[400px]">
    <template #default="{ activeTab }">
      <div v-if="activeTab === 'account'">
        Make changes to your account here.
      </div>
      <div v-if="activeTab === 'password'">
        Change your password here.
      </div>
    </template>
  </Tabs>
<` + `/template>`

const verticalCode = `<script setup>
import { ref } from 'vue'
import { Tabs } from '@/components/ui/tabs'

const activeTab = ref('profile')
const tabs = [
  { value: 'profile', label: 'Profile' },
  { value: 'settings', label: 'Settings' },
  { value: 'help', label: 'Help' },
]
<` + `/script>

<template>
  <Tabs v-model="activeTab" :tabs="tabs" orientation="vertical" class="flex w-[400px]">
    <template #default="{ activeTab }">
      <div v-if="activeTab === 'profile'">
        Profile content here.
      </div>
      <div v-if="activeTab === 'settings'">
        Settings content here.
      </div>
      <div v-if="activeTab === 'help'">
        Help content here.
      </div>
    </template>
  </Tabs>
<` + `/template>`

const disabledCode = `<script setup>
import { ref } from 'vue'
import { Tabs } from '@/components/ui/tabs'

const activeTab = ref('first')
const tabs = [
  { value: 'first', label: 'First' },
  { value: 'second', label: 'Second (Disabled)', disabled: true },
  { value: 'third', label: 'Third' },
]
<` + `/script>

<template>
  <Tabs v-model="activeTab" :tabs="tabs" class="w-[400px]">
    <template #default="{ activeTab }">
      <div v-if="activeTab === 'first'">
        First tab content.
      </div>
      <div v-if="activeTab === 'second'">
        This content won't be shown.
      </div>
      <div v-if="activeTab === 'third'">
        Third tab content.
      </div>
    </template>
  </Tabs>
<` + `/template>`


const staticCode = `<script setup>
import { ref } from 'vue'
import { Tabs } from '@/components/ui/tabs'

const activeTab = ref('static1')
const tabs = [
  { value: 'static1', label: '静态内容1' },
  { value: 'static2', label: '静态内容2' },
  { value: 'static3', label: '静态内容3' },
]
<` + `/script>

<template>
  <Tabs v-model="activeTab" :tabs="tabs" class="w-[400px]">
    <template #default="{ activeTab }">
      <div v-if="activeTab === 'static1'" class="p-4 border border-border rounded-md">
        <h3 class="text-lg font-medium mb-2">静态内容1</h3>
        <p class="text-sm text-muted-foreground">
          这是静态内容，切换时不会触发任何函数调用。
        </p>
      </div>
      <div v-if="activeTab === 'static2'" class="p-4 border border-border rounded-md">
        <h3 class="text-lg font-medium mb-2">静态内容2</h3>
        <p class="text-sm text-muted-foreground">
          纯内容切换，适合展示固定的信息。
        </p>
      </div>
      <div v-if="activeTab === 'static3'" class="p-4 border border-border rounded-md">
        <h3 class="text-lg font-medium mb-2">静态内容3</h3>
        <p class="text-sm text-muted-foreground">
          不需要动态加载的内容。
        </p>
      </div>
    </template>
  </Tabs>
<` + `/template>`

const callbackCode = `<script setup>
import { ref } from 'vue'
import { Tabs } from '@/components/ui/tabs'

const activeTab = ref('users')
const currentData = ref(null)
const isLoading = ref(false)

const tabs = [
  { value: 'users', label: '用户管理' },
  { value: 'orders', label: '订单管理' },
  { value: 'products', label: '商品管理' },
]

// 模拟异步数据获取
async function fetchUsersData() {
  console.log('调用用户数据API...')
  // 模拟网络延迟
  await new Promise(resolve => setTimeout(resolve, 1500))
  currentData.value = {
    type: 'users',
    count: Math.floor(Math.random() * 1000) + 100,
    timestamp: new Date().toLocaleTimeString(),
    data: ['张三', '李四', '王五', '赵六']
  }
}

async function fetchOrdersData() {
  console.log('调用订单数据API...')
  // 模拟网络延迟
  await new Promise(resolve => setTimeout(resolve, 2000))
  currentData.value = {
    type: 'orders',
    count: Math.floor(Math.random() * 500) + 50,
    timestamp: new Date().toLocaleTimeString(),
    data: ['订单001', '订单002', '订单003', '订单004']
  }
}

async function fetchProductsData() {
  console.log('调用商品数据API...')
  // 模拟网络延迟
  await new Promise(resolve => setTimeout(resolve, 1000))
  currentData.value = {
    type: 'products',
    count: Math.floor(Math.random() * 200) + 20,
    timestamp: new Date().toLocaleTimeString(),
    data: ['商品A', '商品B', '商品C', '商品D']
  }
}

// 异步标签切换回调函数
async function handleTabChange(tabValue) {
  console.log(\`标签切换到: \${tabValue}\`)
  // 立即清空当前数据，显示 loading
  currentData.value = null
  isLoading.value = true
  
  try {
    switch (tabValue) {
      case 'users':
        await fetchUsersData()
        break
      case 'orders':
        await fetchOrdersData()
        break
      case 'products':
        await fetchProductsData()
        break
    }
  } finally {
    isLoading.value = false
  }
}

// 初始化数据
fetchUsersData()
<` + `/script>

<template>
  <Tabs 
    v-model="activeTab" 
    :tabs="tabs" 
    :on-tab-change="handleTabChange"
    :loading="isLoading"
    class="w-[400px]"
  >
    <template #default="{ activeTab }">
      <!-- 加载状态 -->
      <div v-if="isLoading" class="p-4 border border-border rounded-md">
        <div class="flex items-center justify-center">
          <div class="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
          <span class="ml-2 text-sm text-muted-foreground">加载中...</span>
        </div>
      </div>
      
      <!-- 数据内容 -->
      <div v-else-if="currentData" class="p-4 border border-border rounded-md">
        <h3 class="text-lg font-medium mb-2">{{ currentData.type }} 数据</h3>
        <p class="text-sm text-muted-foreground">
          数量: {{ currentData.count }}
        </p>
        <p class="text-sm text-muted-foreground">
          更新时间: {{ currentData.timestamp }}
        </p>
        <div class="mt-2">
          <p class="text-sm font-medium">数据列表:</p>
          <ul class="text-sm text-muted-foreground">
            <li v-for="item in currentData.data" :key="item">
              {{ item }}
            </li>
          </ul>
        </div>
      </div>
    </template>
  </Tabs>
<` + `/template>`

const underlineCode = `<script setup>
import { ref } from 'vue'
import { Tabs } from '@/components/ui/tabs'

const activeTab = ref('home')
const tabs = [
  { value: 'home', label: '首页' },
  { value: 'about', label: '关于' },
  { value: 'contact', label: '联系' },
]
<` + `/script>

<template>
  <!-- 底部横条样式，无内容区域 -->
  <Tabs 
    v-model="activeTab" 
    :tabs="tabs" 
    variant="underline"
    class="w-[400px]"
  />
  
  <!-- 或者带内容区域 -->
  <Tabs 
    v-model="activeTab" 
    :tabs="tabs" 
    variant="underline"
    class="w-[400px]"
  >
    <template #default="{ activeTab }">
      <div v-if="activeTab === 'home'" class="p-4">
        <h3 class="text-lg font-medium mb-2">首页内容</h3>
        <p class="text-sm text-muted-foreground">这是首页的内容</p>
      </div>
      <div v-if="activeTab === 'about'" class="p-4">
        <h3 class="text-lg font-medium mb-2">关于我们</h3>
        <p class="text-sm text-muted-foreground">这是关于页面的内容</p>
      </div>
      <div v-if="activeTab === 'contact'" class="p-4">
        <h3 class="text-lg font-medium mb-2">联系我们</h3>
        <p class="text-sm text-muted-foreground">这是联系页面的内容</p>
      </div>
    </template>
  </Tabs>
<` + `/template>`

const customCode = `<script setup>
import { ref } from 'vue'
import { Tabs } from '@/components/ui/tabs'

const activeTab = ref('custom1')
const tabs = [
  { value: 'custom1', label: '自定义标签1' },
  { value: 'custom2', label: '自定义标签2' },
  { value: 'custom3', label: '自定义标签3' },
]
<` + `/script>

<template>
  <!-- 自定义标签样式 -->
  <Tabs v-model="activeTab" :tabs="tabs" class="w-[400px]">
    <!-- 自定义标签外观 -->
    <template #tab="{ tab, isActive, isDisabled }">
      <div class="flex items-center space-x-2">
        <div 
          :class="[
            'w-2 h-2 rounded-full',
            isActive ? 'bg-green-500' : 'bg-gray-300'
          ]"
        />
        <span :class="[
          'font-medium',
          isActive ? 'text-green-600' : 'text-gray-600',
          isDisabled ? 'opacity-50' : ''
        ]">
          {{ tab.label }}
        </span>
        <span v-if="isActive" class="text-green-500">✓</span>
      </div>
    </template>
    
    <!-- 自定义内容区域 -->
    <template #default="{ activeTab }">
      <div v-if="activeTab === 'custom1'" class="mt-4">
        <div class="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-6 rounded-lg">
          <h3 class="text-xl font-bold mb-2">自定义内容1</h3>
          <p>这是完全自定义的内容区域，可以使用任何样式和组件。</p>
        </div>
      </div>
      
      <div v-if="activeTab === 'custom2'" class="mt-4">
        <div class="bg-gradient-to-r from-green-500 to-teal-600 text-white p-6 rounded-lg">
          <h3 class="text-xl font-bold mb-2">自定义内容2</h3>
          <p>可以包含表单、图表、列表等任何内容。</p>
          <button class="mt-3 bg-white text-green-600 px-4 py-2 rounded hover:bg-gray-100">
            自定义按钮
          </button>
        </div>
      </div>
      
      <div v-if="activeTab === 'custom3'" class="mt-4">
        <div class="bg-gradient-to-r from-orange-500 to-red-600 text-white p-6 rounded-lg">
          <h3 class="text-xl font-bold mb-2">自定义内容3</h3>
          <p>内容区域完全由用户控制，不受组件限制。</p>
          <div class="mt-3 grid grid-cols-2 gap-2">
            <div class="bg-white/20 p-2 rounded">卡片1</div>
            <div class="bg-white/20 p-2 rounded">卡片2</div>
          </div>
        </div>
      </div>
    </template>
  </Tabs>
<` + `/template>`

const scrollableCode = `<script setup>
import { ref } from 'vue'
import { Tabs } from '@/components/ui/tabs'

const activeTab = ref('tab1')
const activeMobileTab = ref('home')

// 少量标签（移动端不滚动）
const mobileTabs = [
  { value: 'home', label: '首页' },
  { value: 'profile', label: '我的' },
]

// 多个标签（自动启用滚动）
const manyTabs = [
  { value: 'tab1', label: '标签1' },
  { value: 'tab2', label: '标签2' },
  { value: 'tab3', label: '标签3' },
  { value: 'tab4', label: '标签4' },
  { value: 'tab5', label: '标签5' },
  { value: 'tab6', label: '标签6' },
  { value: 'tab7', label: '标签7' },
  { value: 'tab8', label: '标签8' },
  { value: 'tab9', label: '标签9' },
  { value: 'tab10', label: '标签10' },
]
<` + `/script>

<template>
  <!-- 移动端少量标签（不滚动，居中显示） -->
  <Tabs v-model="activeMobileTab" :tabs="mobileTabs" class="w-full">
    <template #default="{ activeTab }">
      <div class="p-4 border border-border rounded-md">
        <h3 class="text-lg font-medium mb-2">当前标签: {{ activeTab }}</h3>
        <p class="text-sm text-muted-foreground">
          移动端只有 2 个标签时，标签会居中显示，不启用滚动。
        </p>
      </div>
    </template>
  </Tabs>
  
  <!-- 自动检测：标签数量 > 4 时启用滚动 -->
  <Tabs v-model="activeTab" :tabs="manyTabs" class="w-full">
    <template #default="{ activeTab }">
      <div class="p-4 border border-border rounded-md">
        <h3 class="text-lg font-medium mb-2">当前标签: {{ activeTab }}</h3>
        <p class="text-sm text-muted-foreground">
          标签数量超过 4 个时自动启用滚动。
        </p>
      </div>
    </template>
  </Tabs>
  
  <!-- 手动控制滚动 -->
  <Tabs v-model="activeTab" :tabs="manyTabs" :scrollable="true" class="w-full">
    <template #default="{ activeTab }">
      <div class="p-4 border border-border rounded-md">
        <h3 class="text-lg font-medium mb-2">当前标签: {{ activeTab }}</h3>
        <p class="text-sm text-muted-foreground">
          通过 scrollable="true" 强制启用滚动。
        </p>
      </div>
    </template>
  </Tabs>
<` + `/template>`
</script>

<template>
  <div class="space-y-8">
    <!-- 页面标题 -->
    <div class="space-y-2">
      <h1 class="text-3xl font-bold text-foreground">
        Tabs
      </h1>
      <p class="text-lg text-muted-foreground">
        用于组织和切换内容区域的标签页组件，支持水平和垂直布局。
      </p>
    </div>

    <!-- 基础示例 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        基础用法
      </h2>
      <CodePreview :code="basicCode" title="基础用法">
        <Tabs v-model="activeTab" :tabs="basicTabs" class="w-[400px]">
          <template #default="{ activeTab }">
            <div v-if="activeTab === 'account'" class="p-4 border border-border rounded-md">
              <h3 class="text-lg font-medium mb-2">Account Settings</h3>
              <p class="text-sm text-muted-foreground">
                Make changes to your account here. Click save when you're done.
              </p>
            </div>
            <div v-if="activeTab === 'password'" class="p-4 border border-border rounded-md">
              <h3 class="text-lg font-medium mb-2">Password Settings</h3>
              <p class="text-sm text-muted-foreground">
                Change your password here. After saving, you'll be logged out.
              </p>
            </div>
          </template>
        </Tabs>
      </CodePreview>
    </section>

    <!-- 垂直布局 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        垂直布局
      </h2>
      <CodePreview :code="verticalCode" title="垂直布局">
        <Tabs v-model="activeVerticalTab" :tabs="verticalTabs" orientation="vertical" class="flex w-[400px]">
          <template #default="{ activeTab }">
            <div v-if="activeTab === 'profile'" class="p-4 border border-border rounded-md">
              <h3 class="text-lg font-medium mb-2">Profile Information</h3>
              <p class="text-sm text-muted-foreground">
                Update your profile information and preferences.
              </p>
            </div>
            <div v-if="activeTab === 'settings'" class="p-4 border border-border rounded-md">
              <h3 class="text-lg font-medium mb-2">Application Settings</h3>
              <p class="text-sm text-muted-foreground">
                Configure your application settings and preferences.
              </p>
            </div>
            <div v-if="activeTab === 'help'" class="p-4 border border-border rounded-md">
              <h3 class="text-lg font-medium mb-2">Help & Support</h3>
              <p class="text-sm text-muted-foreground">
                Get help and support for using the application.
              </p>
            </div>
          </template>
        </Tabs>
      </CodePreview>
    </section>

    <!-- 禁用状态 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        禁用状态
      </h2>
      <CodePreview :code="disabledCode" title="禁用状态">
        <Tabs v-model="activeTab" :tabs="disabledTabs" class="w-[400px]">
          <template #default="{ activeTab }">
            <div v-if="activeTab === 'first'" class="p-4 border border-border rounded-md">
              <h3 class="text-lg font-medium mb-2">First Tab</h3>
              <p class="text-sm text-muted-foreground">
                This is the first tab content.
              </p>
            </div>
            <div v-if="activeTab === 'second'" class="p-4 border border-border rounded-md">
              <h3 class="text-lg font-medium mb-2">Second Tab</h3>
              <p class="text-sm text-muted-foreground">
                This content won't be shown because the tab is disabled.
              </p>
            </div>
            <div v-if="activeTab === 'third'" class="p-4 border border-border rounded-md">
              <h3 class="text-lg font-medium mb-2">Third Tab</h3>
              <p class="text-sm text-muted-foreground">
                This is the third tab content.
              </p>
            </div>
          </template>
        </Tabs>
      </CodePreview>
    </section>


    <!-- 静态标签 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        静态标签（纯内容切换）
      </h2>
      <p class="text-muted-foreground">
        切换标签时只是内容的显示/隐藏，不会触发任何函数调用，适合展示固定内容。
      </p>
      <CodePreview :code="staticCode" title="静态标签">
        <Tabs v-model="activeStaticTab" :tabs="staticTabs" class="w-[400px]">
          <template #default="{ activeTab }">
            <div v-if="activeTab === 'static1'" class="p-4 border border-border rounded-md">
              <h3 class="text-lg font-medium mb-2">静态内容1</h3>
              <p class="text-sm text-muted-foreground">
                这是静态内容，切换时不会触发任何函数调用。
              </p>
              <p class="text-sm text-muted-foreground">
                适合展示固定的信息、文档或说明。
              </p>
            </div>
            <div v-if="activeTab === 'static2'" class="p-4 border border-border rounded-md">
              <h3 class="text-lg font-medium mb-2">静态内容2</h3>
              <p class="text-sm text-muted-foreground">
                纯内容切换，适合展示固定的信息。
              </p>
              <p class="text-sm text-muted-foreground">
                性能更好，因为不需要重新渲染或获取数据。
              </p>
            </div>
            <div v-if="activeTab === 'static3'" class="p-4 border border-border rounded-md">
              <h3 class="text-lg font-medium mb-2">静态内容3</h3>
              <p class="text-sm text-muted-foreground">
                不需要动态加载的内容。
              </p>
              <p class="text-sm text-muted-foreground">
                比如帮助文档、使用说明等。
              </p>
            </div>
          </template>
        </Tabs>
      </CodePreview>
    </section>

    <!-- 异步回调函数演示 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        异步回调函数（加载期间禁用切换）
      </h2>
      <p class="text-muted-foreground">
        使用 <code class="px-1 py-0.5 bg-muted rounded">onTabChange</code> 异步回调函数，在数据加载期间禁用其他标签的切换，确保数据完整性。
      </p>
      <CodePreview :code="callbackCode" title="异步回调函数演示">
        <Tabs 
          v-model="activeCallbackTab" 
          :tabs="callbackTabs" 
          :on-tab-change="handleTabChange"
          :loading="isLoading"
          class="w-[400px]"
        >
          <template #default="{ activeTab }">
            <!-- 加载状态 -->
            <div v-if="isLoading" class="p-4 border border-border rounded-md">
              <div class="flex items-center justify-center">
                <div class="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
                <span class="ml-2 text-sm text-muted-foreground">加载中...</span>
              </div>
            </div>
            
            <!-- 数据内容 -->
            <div v-else-if="currentData" class="p-4 border border-border rounded-md">
              <h3 class="text-lg font-medium mb-2">{{ currentData.type }} 数据</h3>
              <p class="text-sm text-muted-foreground">
                数量: {{ currentData.count }}
              </p>
              <p class="text-sm text-muted-foreground">
                更新时间: {{ currentData.timestamp }}
              </p>
              <div class="mt-2">
                <p class="text-sm font-medium">数据列表:</p>
                <ul class="text-sm text-muted-foreground">
                  <li v-for="item in currentData.data" :key="item">
                    {{ item }}
                  </li>
                </ul>
              </div>
            </div>
          </template>
        </Tabs>
      </CodePreview>
    </section>

    <!-- 底部横条样式 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        底部横条样式（underline）
      </h2>
      <p class="text-muted-foreground">
        使用 <code class="px-1 py-0.5 bg-muted rounded">variant="underline"</code> 可以显示底部横条选中的样式，适合导航栏使用。
      </p>
      <CodePreview :code="underlineCode" title="底部横条样式">
        <div class="space-y-6">
          <!-- 无内容区域 -->
          <div>
            <h3 class="text-sm font-medium mb-3">纯导航样式（无内容区域）</h3>
            <Tabs 
              v-model="activeUnderlineTab" 
              :tabs="underlineTabs" 
              variant="underline"
              class="w-[400px]"
            />
          </div>
          
          <!-- 带内容区域 -->
          <div>
            <h3 class="text-sm font-medium mb-3">带内容区域</h3>
            <Tabs 
              v-model="activeUnderlineTab" 
              :tabs="underlineTabs" 
              variant="underline"
              class="w-[400px]"
            >
              <template #default="{ activeTab }">
                <div v-if="activeTab === 'home'" class="p-4 border border-border rounded-md">
                  <h3 class="text-lg font-medium mb-2">首页内容</h3>
                  <p class="text-sm text-muted-foreground">这是首页的内容</p>
                </div>
                <div v-if="activeTab === 'about'" class="p-4 border border-border rounded-md">
                  <h3 class="text-lg font-medium mb-2">关于我们</h3>
                  <p class="text-sm text-muted-foreground">这是关于页面的内容</p>
                </div>
                <div v-if="activeTab === 'contact'" class="p-4 border border-border rounded-md">
                  <h3 class="text-lg font-medium mb-2">联系我们</h3>
                  <p class="text-sm text-muted-foreground">这是联系页面的内容</p>
                </div>
              </template>
            </Tabs>
          </div>
        </div>
      </CodePreview>
    </section>

    <!-- 自定义标签和内容演示 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        自定义标签样式和内容
      </h2>
      <p class="text-muted-foreground">
        通过 <code class="px-1 py-0.5 bg-muted rounded">#tab</code> 插槽自定义标签外观，通过 <code class="px-1 py-0.5 bg-muted rounded">#default</code> 插槽自定义内容区域。
      </p>
      <CodePreview :code="customCode" title="自定义标签和内容演示">
        <Tabs v-model="activeCustomTab" :tabs="[
          { value: 'custom1', label: '自定义标签1' },
          { value: 'custom2', label: '自定义标签2' },
          { value: 'custom3', label: '自定义标签3' },
        ]" class="w-[400px]">
          <!-- 自定义标签外观 -->
          <template #tab="{ tab, isActive, isDisabled }">
            <div class="flex items-center space-x-2">
              <div 
                :class="[
                  'w-2 h-2 rounded-full',
                  isActive ? 'bg-green-500' : 'bg-gray-300'
                ]"
              />
              <span :class="[
                'font-medium',
                isActive ? 'text-green-600' : 'text-gray-600',
                isDisabled ? 'opacity-50' : ''
              ]">
                {{ tab.label }}
              </span>
              <span v-if="isActive" class="text-green-500">✓</span>
            </div>
          </template>
          
          <!-- 自定义内容区域 -->
          <template #default="{ activeTab }">
            <div v-if="activeTab === 'custom1'" class="mt-4">
              <div class="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-6 rounded-lg">
                <h3 class="text-xl font-bold mb-2">自定义内容1</h3>
                <p>这是完全自定义的内容区域，可以使用任何样式和组件。</p>
              </div>
            </div>
            
            <div v-if="activeTab === 'custom2'" class="mt-4">
              <div class="bg-gradient-to-r from-green-500 to-teal-600 text-white p-6 rounded-lg">
                <h3 class="text-xl font-bold mb-2">自定义内容2</h3>
                <p>可以包含表单、图表、列表等任何内容。</p>
                <button class="mt-3 bg-white text-green-600 px-4 py-2 rounded hover:bg-gray-100">
                  自定义按钮
                </button>
              </div>
            </div>
            
            <div v-if="activeTab === 'custom3'" class="mt-4">
              <div class="bg-gradient-to-r from-orange-500 to-red-600 text-white p-6 rounded-lg">
                <h3 class="text-xl font-bold mb-2">自定义内容3</h3>
                <p>内容区域完全由用户控制，不受组件限制。</p>
                <div class="mt-3 grid grid-cols-2 gap-2">
                  <div class="bg-white/20 p-2 rounded">卡片1</div>
                  <div class="bg-white/20 p-2 rounded">卡片2</div>
                </div>
              </div>
            </div>
          </template>
        </Tabs>
      </CodePreview>
    </section>

    <!-- 移动端滚动支持 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        移动端滚动支持（自动检测）
      </h2>
      <p class="text-muted-foreground">
        组件会自动检测移动端（屏幕宽度 < 768px）或标签数量超过 4 个时启用水平滚动。也可以通过 <code class="px-1 py-0.5 bg-muted rounded">scrollable</code> 属性手动控制。
      </p>
      <CodePreview :code="scrollableCode" title="移动端滚动演示">
        <div class="space-y-6">
          <!-- 移动端少量标签（不滚动） -->
          <div>
            <h3 class="text-sm font-medium mb-3">移动端少量标签（不滚动，居中显示）</h3>
            <Tabs v-model="activeMobileTab" :tabs="mobileTabs" class="w-full">
              <template #default="{ activeTab }">
                <div class="p-4 border border-border rounded-md">
                  <h3 class="text-lg font-medium mb-2">当前标签: {{ activeTab }}</h3>
                  <p class="text-sm text-muted-foreground">
                    移动端只有 2 个标签时，标签会居中显示，不启用滚动。
                  </p>
                </div>
              </template>
            </Tabs>
          </div>
          
          <!-- 自动检测（标签数量 > 4） -->
          <div>
            <h3 class="text-sm font-medium mb-3">自动检测（标签数量 > 4）</h3>
            <Tabs v-model="activeScrollableTab" :tabs="scrollableTabs" class="w-full">
              <template #default="{ activeTab }">
                <div class="p-4 border border-border rounded-md">
                  <h3 class="text-lg font-medium mb-2">当前标签: {{ activeTab }}</h3>
                  <p class="text-sm text-muted-foreground">
                    标签数量超过 4 个时自动启用滚动。
                  </p>
                </div>
              </template>
            </Tabs>
          </div>
          
          <!-- 手动控制滚动 -->
          <div>
            <h3 class="text-sm font-medium mb-3">手动控制滚动</h3>
            <Tabs v-model="activeScrollableTab" :tabs="scrollableTabs" :scrollable="true" class="w-full">
              <template #default="{ activeTab }">
                <div class="p-4 border border-border rounded-md">
                  <h3 class="text-lg font-medium mb-2">当前标签: {{ activeTab }}</h3>
                  <p class="text-sm text-muted-foreground">
                    通过 <code class="px-1 py-0.5 bg-muted rounded">scrollable="true"</code> 强制启用滚动。
                  </p>
                </div>
              </template>
            </Tabs>
          </div>
          
          <!-- 底部横条样式，自动检测 -->
          <div>
            <h3 class="text-sm font-medium mb-3">底部横条样式（自动检测）</h3>
            <Tabs v-model="activeScrollableTab" :tabs="scrollableTabs" variant="underline" class="w-full">
              <template #default="{ activeTab }">
                <div class="p-4 border border-border rounded-md">
                  <h3 class="text-lg font-medium mb-2">当前标签: {{ activeTab }}</h3>
                  <p class="text-sm text-muted-foreground">
                    底部横条样式也支持自动检测。
                  </p>
                </div>
              </template>
            </Tabs>
          </div>
        </div>
      </CodePreview>
    </section>

    <!-- 特性展示 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        组件特性
      </h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="p-4 border border-border rounded-lg">
          <h3 class="text-lg font-medium mb-2">键盘导航</h3>
          <ul class="text-sm text-muted-foreground space-y-1">
            <li>• <code class="px-1 py-0.5 bg-muted rounded">Tab</code> - 在标签间切换</li>
            <li>• <code class="px-1 py-0.5 bg-muted rounded">←/→</code> - 水平布局时切换标签</li>
            <li>• <code class="px-1 py-0.5 bg-muted rounded">↑/↓</code> - 垂直布局时切换标签</li>
            <li>• <code class="px-1 py-0.5 bg-muted rounded">Enter/Space</code> - 激活标签</li>
          </ul>
        </div>
        
        <div class="p-4 border border-border rounded-lg">
          <h3 class="text-lg font-medium mb-2">无障碍支持</h3>
          <ul class="text-sm text-muted-foreground space-y-1">
            <li>• 完整的 ARIA 标记</li>
            <li>• 屏幕阅读器支持</li>
            <li>• 键盘焦点管理</li>
            <li>• 语义化HTML结构</li>
          </ul>
        </div>
      </div>
    </section>

    <!-- API 文档 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        API
      </h2>
      
      <!-- Tabs Props -->
      <div class="space-y-4">
        <h3 class="text-xl font-medium">Tabs Props</h3>
        <div class="overflow-hidden rounded-lg border border-border">
          <table class="w-full">
            <thead class="bg-muted">
              <tr>
                <th class="px-4 py-3 text-left text-sm font-medium text-foreground">
                  属性
                </th>
                <th class="px-4 py-3 text-left text-sm font-medium text-foreground">
                  类型
                </th>
                <th class="px-4 py-3 text-left text-sm font-medium text-foreground">
                  默认值
                </th>
                <th class="px-4 py-3 text-left text-sm font-medium text-foreground">
                  说明
                </th>
              </tr>
            </thead>
            <tbody class="bg-background">
              <tr class="border-t border-border">
                <td class="px-4 py-3 text-sm">v-model</td>
                <td class="px-4 py-3 text-sm text-muted-foreground">string</td>
                <td class="px-4 py-3 text-sm text-muted-foreground">-</td>
                <td class="px-4 py-3 text-sm text-muted-foreground">当前激活的标签值</td>
              </tr>
              <tr class="border-t border-border">
                <td class="px-4 py-3 text-sm">defaultValue</td>
                <td class="px-4 py-3 text-sm text-muted-foreground">string</td>
                <td class="px-4 py-3 text-sm text-muted-foreground">-</td>
                <td class="px-4 py-3 text-sm text-muted-foreground">默认激活的标签值</td>
              </tr>
              <tr class="border-t border-border">
                <td class="px-4 py-3 text-sm">tabs</td>
                <td class="px-4 py-3 text-sm text-muted-foreground">TabItem[]</td>
                <td class="px-4 py-3 text-sm text-muted-foreground">[]</td>
                <td class="px-4 py-3 text-sm text-muted-foreground">标签页配置数组</td>
              </tr>
              <tr class="border-t border-border">
                <td class="px-4 py-3 text-sm">orientation</td>
                <td class="px-4 py-3 text-sm text-muted-foreground">'horizontal' | 'vertical'</td>
                <td class="px-4 py-3 text-sm text-muted-foreground">'horizontal'</td>
                <td class="px-4 py-3 text-sm text-muted-foreground">标签页布局方向</td>
              </tr>
              <tr class="border-t border-border">
                <td class="px-4 py-3 text-sm">variant</td>
                <td class="px-4 py-3 text-sm text-muted-foreground">'default' | 'underline'</td>
                <td class="px-4 py-3 text-sm text-muted-foreground">'default'</td>
                <td class="px-4 py-3 text-sm text-muted-foreground">标签页样式变体</td>
              </tr>
              <tr class="border-t border-border">
                <td class="px-4 py-3 text-sm">onTabChange</td>
                <td class="px-4 py-3 text-sm text-muted-foreground">(tabValue: string) => Promise&lt;void&gt; | void</td>
                <td class="px-4 py-3 text-sm text-muted-foreground">-</td>
                <td class="px-4 py-3 text-sm text-muted-foreground">标签切换时的回调函数（支持异步）</td>
              </tr>
              <tr class="border-t border-border">
                <td class="px-4 py-3 text-sm">loading</td>
                <td class="px-4 py-3 text-sm text-muted-foreground">boolean</td>
                <td class="px-4 py-3 text-sm text-muted-foreground">false</td>
                <td class="px-4 py-3 text-sm text-muted-foreground">是否处于加载状态（禁用所有标签）</td>
              </tr>
              <tr class="border-t border-border">
                <td class="px-4 py-3 text-sm">scrollable</td>
                <td class="px-4 py-3 text-sm text-muted-foreground">boolean?</td>
                <td class="px-4 py-3 text-sm text-muted-foreground">undefined</td>
                <td class="px-4 py-3 text-sm text-muted-foreground">是否启用水平滚动。undefined 时自动检测（移动端或标签数 > 4）</td>
              </tr>
              <tr class="border-t border-border">
                <td class="px-4 py-3 text-sm">class</td>
                <td class="px-4 py-3 text-sm text-muted-foreground">string</td>
                <td class="px-4 py-3 text-sm text-muted-foreground">-</td>
                <td class="px-4 py-3 text-sm text-muted-foreground">自定义样式类</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- TabItem Type -->
      <div class="space-y-4">
        <h3 class="text-xl font-medium">TabItem 类型</h3>
        <div class="overflow-hidden rounded-lg border border-border">
          <table class="w-full">
            <thead class="bg-muted">
              <tr>
                <th class="px-4 py-3 text-left text-sm font-medium text-foreground">
                  属性
                </th>
                <th class="px-4 py-3 text-left text-sm font-medium text-foreground">
                  类型
                </th>
                <th class="px-4 py-3 text-left text-sm font-medium text-foreground">
                  说明
                </th>
              </tr>
            </thead>
            <tbody class="bg-background">
              <tr class="border-t border-border">
                <td class="px-4 py-3 text-sm">value</td>
                <td class="px-4 py-3 text-sm text-muted-foreground">string</td>
                <td class="px-4 py-3 text-sm text-muted-foreground">标签的唯一标识</td>
              </tr>
              <tr class="border-t border-border">
                <td class="px-4 py-3 text-sm">label</td>
                <td class="px-4 py-3 text-sm text-muted-foreground">string</td>
                <td class="px-4 py-3 text-sm text-muted-foreground">标签显示的文本</td>
              </tr>
              <tr class="border-t border-border">
                <td class="px-4 py-3 text-sm">disabled</td>
                <td class="px-4 py-3 text-sm text-muted-foreground">boolean?</td>
                <td class="px-4 py-3 text-sm text-muted-foreground">是否禁用该标签</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Events -->
      <div class="space-y-4">
        <h3 class="text-xl font-medium">事件</h3>
        <div class="overflow-hidden rounded-lg border border-border">
          <table class="w-full">
            <thead class="bg-muted">
              <tr>
                <th class="px-4 py-3 text-left text-sm font-medium text-foreground">
                  事件名
                </th>
                <th class="px-4 py-3 text-left text-sm font-medium text-foreground">
                  参数
                </th>
                <th class="px-4 py-3 text-left text-sm font-medium text-foreground">
                  说明
                </th>
              </tr>
            </thead>
            <tbody class="bg-background">
              <tr class="border-t border-border">
                <td class="px-4 py-3 text-sm">update:modelValue</td>
                <td class="px-4 py-3 text-sm text-muted-foreground">value: string</td>
                <td class="px-4 py-3 text-sm text-muted-foreground">值变更时触发</td>
              </tr>
              <tr class="border-t border-border">
                <td class="px-4 py-3 text-sm">change</td>
                <td class="px-4 py-3 text-sm text-muted-foreground">value: string</td>
                <td class="px-4 py-3 text-sm text-muted-foreground">标签切换时触发</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
table {
  border-collapse: collapse;
}

code {
  font-family: 'JetBrains Mono', 'Fira Code', 'Monaco', 'Cascadia Code', monospace;
}
</style>
