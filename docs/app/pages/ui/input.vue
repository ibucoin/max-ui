<script setup>
// 示例数据
import { ref } from 'vue'
import CodePreview from '~/components/CodePreview.vue'
import Button from '~/components/ui/button/Button.vue'
import Input from '~/components/ui/input/Input.vue'

import Label from '~/components/ui/label/Label.vue'

definePageMeta({
  layout: 'demo'
})

useHead({
  title: 'Input - Max UI',
})

const codeExample = `<script setup>
import Input from '~/components/ui/input/Input.vue'
import { ref } from 'vue'

const value = ref('')
  <` + `/script>

<template>
  <Input v-model="value" placeholder="请输入内容" />
  <` + `/template>`

const variantCode = `<!-- 不同变体 -->
<Input placeholder="默认输入框" />
<Input variant="error" placeholder="错误状态输入框" />`

const sizeCode = `<!-- 不同尺寸 -->
<Input size="sm" placeholder="小尺寸" />
<Input size="default" placeholder="默认尺寸" />
<Input size="lg" placeholder="大尺寸" />`

const typeCode = `<!-- 不同类型 -->
<Input type="text" placeholder="文本输入" />
<Input type="password" placeholder="密码输入" />
<Input type="email" placeholder="邮箱输入" />
<Input type="number" placeholder="数字输入" />`

const labelCode = `<template>
  <div class="grid w-full max-w-sm items-center gap-1.5">
    <Label for="email">Email</Label>
    <Input id="email" type="email" placeholder="Email" />
  </div>

  <div class="grid w-full max-w-sm items-center gap-1.5">
    <Label for="username">Username</Label>
    <Input id="username" type="text" placeholder="Enter your username" />
  </div>

  <div class="grid w-full max-w-sm items-center gap-1.5">
    <Label for="password">Password</Label>
    <Input id="password" type="password" placeholder="Enter your password" />
  </div>
  <` + `/template>`

const inputWithButtonCode = `<template>
  <!-- 订阅表单 -->
  <div class="flex w-full max-w-sm items-center gap-1.5">
    <Input id="email" type="email" placeholder="Email" />
  <Button type="submit">Subscribe<` + `/Button>
  </div>

  <!-- 搜索框 -->
  <div class="flex w-full max-w-md items-center gap-2">
    <Input placeholder="搜索..." />
    <Button variant="outline" size="icon">
      <div class="i-lucide-search" />
  <` + `/Button>
  </div>

  <!-- 带标签的搜索 -->
  <div class="grid w-full max-w-md gap-1.5">
    <Label for="search">搜索</Label>
    <div class="flex items-center gap-2">
      <Input id="search" placeholder="输入关键词..." />
  <Button>搜索<` + `/Button>
    </div>
  </div>
  <` + `/template>`

const inputWithIconCode = `<template>
  <!-- 左侧搜索图标 -->
  <div class="relative w-full max-w-sm">
    <Input id="search" type="text" placeholder="Search..." class="pl-10" />
    <div class="absolute left-0 inset-y-0 flex items-center justify-center px-3">
      <div class="i-lucide-search w-4 h-4 text-muted-foreground" />
    </div>
  </div>

  <!-- 右侧眼睛图标（密码框） -->
  <div class="relative w-full max-w-sm">
    <Input id="password" type="password" placeholder="Password..." class="pr-10" />
    <div class="absolute right-0 inset-y-0 flex items-center justify-center px-3">
      <div class="i-lucide-eye w-4 h-4 text-muted-foreground cursor-pointer" />
    </div>
  </div>

  <!-- 邮箱图标 -->
  <div class="relative w-full max-w-sm">
    <Input id="email" type="email" placeholder="Email..." class="pl-10" />
    <div class="absolute left-0 inset-y-0 flex items-center justify-center px-3">
      <div class="i-lucide-mail w-4 h-4 text-muted-foreground" />
    </div>
  </div>

  <!-- 用户图标 -->
  <div class="relative w-full max-w-sm">
    <Input id="username" type="text" placeholder="Username..." class="pl-10" />
    <div class="absolute left-0 inset-y-0 flex items-center justify-center px-3">
      <div class="i-lucide-user w-4 h-4 text-muted-foreground" />
    </div>
  </div>
  <` + `/template>`
const textValue = ref('')
const passwordValue = ref('')
const emailValue = ref('')
const numberValue = ref('')
const errorValue = ref('错误的输入')
</script>

<template>
  <div class="space-y-8">
    <!-- 页面标题 -->
    <div class="space-y-2">
      <h1 class="text-3xl font-bold text-foreground">
        Input
      </h1>
      <p class="text-lg text-muted-foreground">
        用于用户输入的表单组件，支持多种类型和状态。
      </p>
    </div>

    <!-- 基础示例 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        基础用法
      </h2>
      <CodePreview :code="codeExample" title="基础用法">
        <div class="flex flex-col gap-4 max-w-sm">
          <Input v-model="textValue" placeholder="请输入内容" />
          <p class="text-sm text-muted-foreground">
            输入值: {{ textValue || '(空)' }}
          </p>
        </div>
      </CodePreview>
    </section>

    <!-- 变体展示 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        输入框变体
      </h2>
      <CodePreview :code="variantCode" title="不同变体">
        <div class="flex flex-col gap-4 max-w-sm">
          <div>
            <label class="text-sm font-medium text-foreground mb-2 block">默认状态</label>
            <Input placeholder="默认输入框" />
          </div>
          <div>
            <label class="text-sm font-medium text-foreground mb-2 block">错误状态</label>
            <Input v-model="errorValue" variant="error" placeholder="错误状态输入框" />
          </div>
        </div>
      </CodePreview>
    </section>

    <!-- 尺寸展示 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        输入框尺寸
      </h2>
      <CodePreview :code="sizeCode" title="不同尺寸">
        <div class="flex flex-col gap-4 max-w-sm">
          <Input size="sm" placeholder="小尺寸" />
          <Input size="default" placeholder="默认尺寸" />
          <Input size="lg" placeholder="大尺寸" />
        </div>
      </CodePreview>
    </section>

    <!-- 类型展示 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        输入类型
      </h2>
      <CodePreview :code="typeCode" title="不同类型">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl">
          <div>
            <label class="text-sm font-medium text-foreground mb-2 block">文本输入</label>
            <Input v-model="textValue" type="text" placeholder="文本输入" />
          </div>
          <div>
            <label class="text-sm font-medium text-foreground mb-2 block">密码输入</label>
            <Input v-model="passwordValue" type="password" placeholder="密码输入" />
          </div>
          <div>
            <label class="text-sm font-medium text-foreground mb-2 block">邮箱输入</label>
            <Input v-model="emailValue" type="email" placeholder="邮箱输入" />
          </div>
          <div>
            <label class="text-sm font-medium text-foreground mb-2 block">数字输入</label>
            <Input v-model="numberValue" type="number" placeholder="数字输入" />
          </div>
        </div>
      </CodePreview>
    </section>

    <!-- 状态展示 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        输入框状态
      </h2>
      <CodePreview
        code="<Input placeholder='正常输入框' />
<Input placeholder='禁用输入框' disabled />
<Input value='只读内容' readonly />" title="不同状态"
      >
        <div class="flex flex-col gap-4 max-w-sm">
          <div>
            <label class="text-sm font-medium text-foreground mb-2 block">正常状态</label>
            <Input placeholder="正常输入框" />
          </div>
          <div>
            <label class="text-sm font-medium text-foreground mb-2 block">禁用状态</label>
            <Input placeholder="禁用输入框" disabled />
          </div>
          <div>
            <label class="text-sm font-medium text-foreground mb-2 block">只读状态</label>
            <Input value="只读内容" readonly />
          </div>
        </div>
      </CodePreview>
    </section>

    <!-- 带 Label 演示 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        带标签输入框
      </h2>
      <CodePreview :code="labelCode" title="带 Label">
        <div class="flex flex-col gap-6 max-w-sm">
          <div class="grid w-full items-center gap-1.5">
            <Label for="demo-email">Email</Label>
            <Input id="demo-email" type="email" placeholder="Email" />
          </div>
          <div class="grid w-full items-center gap-1.5">
            <Label for="demo-username">Username</Label>
            <Input id="demo-username" type="text" placeholder="Enter your username" />
          </div>
          <div class="grid w-full items-center gap-1.5">
            <Label for="demo-password">Password</Label>
            <Input id="demo-password" type="password" placeholder="Enter your password" />
          </div>
        </div>
      </CodePreview>
    </section>

    <!-- 带按钮演示 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        带按钮输入框
      </h2>
      <CodePreview :code="inputWithButtonCode" title="带按钮">
        <div class="flex flex-col gap-6">
          <!-- 订阅表单 -->
          <div>
            <h3 class="text-sm font-medium text-foreground mb-3">
              订阅表单
            </h3>
            <div class="flex w-full max-w-sm items-center gap-1.5">
              <Input id="subscribe-email" type="email" placeholder="Email" />
              <Button type="submit">
                Subscribe
              </Button>
            </div>
          </div>

          <!-- 搜索框 -->
          <div>
            <h3 class="text-sm font-medium text-foreground mb-3">
              搜索框
            </h3>
            <div class="flex w-full max-w-md items-center gap-2">
              <Input placeholder="搜索..." />
              <Button variant="outline" size="icon">
                <div class="i-lucide-search" />
              </Button>
            </div>
          </div>

          <!-- 带标签的搜索 -->
          <div>
            <h3 class="text-sm font-medium text-foreground mb-3">
              带标签的搜索
            </h3>
            <div class="grid w-full max-w-md gap-1.5">
              <Label for="search-with-label">搜索</Label>
              <div class="flex items-center gap-2">
                <Input id="search-with-label" placeholder="输入关键词..." />
                <Button>搜索</Button>
              </div>
            </div>
          </div>
        </div>
      </CodePreview>
    </section>

    <!-- 带图标演示 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        带图标输入框
      </h2>
      <CodePreview :code="inputWithIconCode" title="带图标">
        <div class="flex flex-col gap-6">
          <!-- 左侧搜索图标 -->
          <div>
            <h3 class="text-sm font-medium text-foreground mb-3">
              搜索输入框
            </h3>
            <div class="relative w-full max-w-sm">
              <Input id="icon-search" type="text" placeholder="Search..." class="pl-10" />
              <div class="absolute left-0 inset-y-0 flex items-center justify-center px-3">
                <div class="i-lucide-search w-4 h-4 text-muted-foreground" />
              </div>
            </div>
          </div>

          <!-- 密码框 -->
          <div>
            <h3 class="text-sm font-medium text-foreground mb-3">
              密码输入框
            </h3>
            <div class="relative w-full max-w-sm">
              <Input id="icon-password" type="password" placeholder="Password..." class="pr-10" />
              <div class="absolute right-0 inset-y-0 flex items-center justify-center px-3">
                <div class="i-lucide-eye w-4 h-4 text-muted-foreground cursor-pointer" />
              </div>
            </div>
          </div>

          <!-- 其他图标 -->
          <div>
            <h3 class="text-sm font-medium text-foreground mb-3">
              不同图标
            </h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl">
              <div class="relative">
                <Input id="icon-email" type="email" placeholder="Email..." class="pl-10" />
                <div class="absolute left-0 inset-y-0 flex items-center justify-center px-3">
                  <div class="i-lucide-mail w-4 h-4 text-muted-foreground" />
                </div>
              </div>
              <div class="relative">
                <Input id="icon-username" type="text" placeholder="Username..." class="pl-10" />
                <div class="absolute left-0 inset-y-0 flex items-center justify-center px-3">
                  <div class="i-lucide-user w-4 h-4 text-muted-foreground" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </CodePreview>
    </section>

    <!-- API 文档 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        API
      </h2>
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
              <td class="px-4 py-3 text-sm">
                variant
              </td>
              <td class="px-4 py-3 text-sm text-muted-foreground">
                'default' | 'error'
              </td>
              <td class="px-4 py-3 text-sm text-muted-foreground">
                'default'
              </td>
              <td class="px-4 py-3 text-sm text-muted-foreground">
                输入框变体
              </td>
            </tr>
            <tr class="border-t border-border">
              <td class="px-4 py-3 text-sm">
                size
              </td>
              <td class="px-4 py-3 text-sm text-muted-foreground">
                'default' | 'sm' | 'lg'
              </td>
              <td class="px-4 py-3 text-sm text-muted-foreground">
                'default'
              </td>
              <td class="px-4 py-3 text-sm text-muted-foreground">
                输入框尺寸
              </td>
            </tr>
            <tr class="border-t border-border">
              <td class="px-4 py-3 text-sm">
                type
              </td>
              <td class="px-4 py-3 text-sm text-muted-foreground">
                string
              </td>
              <td class="px-4 py-3 text-sm text-muted-foreground">
                'text'
              </td>
              <td class="px-4 py-3 text-sm text-muted-foreground">
                输入框类型
              </td>
            </tr>
            <tr class="border-t border-border">
              <td class="px-4 py-3 text-sm">
                placeholder
              </td>
              <td class="px-4 py-3 text-sm text-muted-foreground">
                string
              </td>
              <td class="px-4 py-3 text-sm text-muted-foreground">
                -
              </td>
              <td class="px-4 py-3 text-sm text-muted-foreground">
                占位符文本
              </td>
            </tr>
            <tr class="border-t border-border">
              <td class="px-4 py-3 text-sm">
                disabled
              </td>
              <td class="px-4 py-3 text-sm text-muted-foreground">
                boolean
              </td>
              <td class="px-4 py-3 text-sm text-muted-foreground">
                false
              </td>
              <td class="px-4 py-3 text-sm text-muted-foreground">
                是否禁用
              </td>
            </tr>
            <tr class="border-t border-border">
              <td class="px-4 py-3 text-sm">
                readonly
              </td>
              <td class="px-4 py-3 text-sm text-muted-foreground">
                boolean
              </td>
              <td class="px-4 py-3 text-sm text-muted-foreground">
                false
              </td>
              <td class="px-4 py-3 text-sm text-muted-foreground">
                是否只读
              </td>
            </tr>
            <tr class="border-t border-border">
              <td class="px-4 py-3 text-sm">
                modelValue
              </td>
              <td class="px-4 py-3 text-sm text-muted-foreground">
                string | number
              </td>
              <td class="px-4 py-3 text-sm text-muted-foreground">
                -
              </td>
              <td class="px-4 py-3 text-sm text-muted-foreground">
                输入框的值
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* 自定义代码块样式 */
pre {
  font-family: 'JetBrains Mono', 'Fira Code', 'Monaco', 'Cascadia Code', monospace;
}

/* 表格样式 */
table {
  border-collapse: collapse;
}
</style>
