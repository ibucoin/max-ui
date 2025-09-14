<script setup lang="ts">
import CodePreview from '~/components/CodePreview.vue'
import Button from '~/components/ui/button/Button.vue'
import { Card } from '~/components/ui/card'

useHead({
  title: 'Card - Max UI',
})

// 代码示例
const basicCode = `<script setup>
import { Card } from '~/components/ui/card'
  <` + `/script>

<template>
  <Card class="w-[350px]">
    <div class="p-6">
      <h3 class="text-2xl font-semibold leading-none tracking-tight mb-2">
        创建项目
      </h3>
      <p class="text-sm text-muted-foreground mb-4">
        部署您的新项目只需几分钟。
      </p>
      <form>
        <div class="grid w-full items-center gap-4">
          <div class="flex flex-col space-y-1.5">
            <label for="name" class="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
              项目名称
            </label>
            <input
              id="name"
              placeholder="我的项目"
              class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            />
          </div>
        </div>
      </form>
      <div class="flex justify-between mt-6">
        <Button variant="outline">取消</Button>
        <Button>创建</Button>
      </div>
    </div>
  </Card>
  <` + `/template>`

const variantsCode = `<script setup>
import { Card } from '~/components/ui/card'
  <` + `/script>

<template>
  <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
    <!-- 默认样式 -->
    <Card>
      <div class="p-6">
        <h3 class="text-2xl font-semibold leading-none tracking-tight mb-2">
          默认样式
        </h3>
        <p class="text-sm text-muted-foreground mb-4">
          标准的卡片样式
        </p>
        <p class="text-sm text-muted-foreground">
          这是默认样式的卡片内容。
        </p>
      </div>
    </Card>
    
    <!-- 轮廓样式 -->
    <Card variant="outline">
      <div class="p-6">
        <h3 class="text-2xl font-semibold leading-none tracking-tight mb-2">
          轮廓样式
        </h3>
        <p class="text-sm text-muted-foreground mb-4">
          带边框的卡片样式
        </p>
        <p class="text-sm text-muted-foreground">
          这是轮廓样式的卡片内容。
        </p>
      </div>
    </Card>
    
    <!-- 幽灵样式 -->
    <Card variant="ghost">
      <div class="p-6">
        <h3 class="text-2xl font-semibold leading-none tracking-tight mb-2">
          幽灵样式
        </h3>
        <p class="text-sm text-muted-foreground mb-4">
          无边框的卡片样式
        </p>
        <p class="text-sm text-muted-foreground">
          这是幽灵样式的卡片内容。
        </p>
      </div>
    </Card>
  </div>
  <` + `/template>`

const sizesCode = `<script setup>
import { Card } from '~/components/ui/card'
  <` + `/script>

<template>
  <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
    <!-- 小尺寸 -->
    <Card size="sm">
      <div>
        <h3 class="text-2xl font-semibold leading-none tracking-tight mb-2">
          小尺寸
        </h3>
        <p class="text-sm text-muted-foreground mb-4">
          紧凑的卡片样式
        </p>
        <p class="text-sm text-muted-foreground">
          小尺寸卡片内容。
        </p>
      </div>
    </Card>
    
    <!-- 中等尺寸 -->
    <Card size="md">
      <div>
        <h3 class="text-2xl font-semibold leading-none tracking-tight mb-2">
          中等尺寸
        </h3>
        <p class="text-sm text-muted-foreground mb-4">
          标准的卡片样式
        </p>
        <p class="text-sm text-muted-foreground">
          中等尺寸卡片内容。
        </p>
      </div>
    </Card>
    
    <!-- 大尺寸 -->
    <Card size="lg">
      <div>
        <h3 class="text-2xl font-semibold leading-none tracking-tight mb-2">
          大尺寸
        </h3>
        <p class="text-sm text-muted-foreground mb-4">
          宽松的卡片样式
        </p>
        <p class="text-sm text-muted-foreground">
          大尺寸卡片内容。
        </p>
      </div>
    </Card>
  </div>
  <` + `/template>`

const useCasesCode = `<script setup>
import { Card } from '~/components/ui/card'
import Button from '~/components/ui/button/Button.vue'
  <` + `/script>

<template>
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    <!-- 用户资料卡片 -->
    <Card>
      <div class="p-6">
        <div class="flex items-center space-x-4 mb-4">
          <div class="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
            <span class="text-white font-semibold text-lg">JD</span>
          </div>
          <div>
            <h3 class="text-lg font-semibold">John Doe</h3>
            <p class="text-sm text-muted-foreground">前端开发工程师</p>
          </div>
        </div>
        <div class="space-y-2 mb-4">
          <div class="flex justify-between text-sm">
            <span class="text-muted-foreground">项目数</span>
            <span class="font-medium">12</span>
          </div>
          <div class="flex justify-between text-sm">
            <span class="text-muted-foreground">完成率</span>
            <span class="font-medium text-green-600">95%</span>
          </div>
          <div class="flex justify-between text-sm">
            <span class="text-muted-foreground">活跃度</span>
            <span class="font-medium">高</span>
          </div>
        </div>
        <Button variant="outline" size="sm" class="w-full">
          查看详情
        </Button>
      </div>
    </Card>
    
    <!-- 项目进度卡片 -->
    <Card variant="outline">
      <div class="p-6">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-lg font-semibold">项目进度</h3>
          <span class="text-sm text-muted-foreground">本周</span>
        </div>
        <div class="space-y-3">
          <div>
            <div class="flex justify-between text-sm mb-1">
              <span>UI 设计</span>
              <span>100%</span>
            </div>
            <div class="w-full bg-muted rounded-full h-2">
              <div class="bg-green-500 h-2 rounded-full w-full"></div>
            </div>
          </div>
          <div>
            <div class="flex justify-between text-sm mb-1">
              <span>前端开发</span>
              <span>75%</span>
            </div>
            <div class="w-full bg-muted rounded-full h-2">
              <div class="bg-blue-500 h-2 rounded-full w-3/4"></div>
            </div>
          </div>
          <div>
            <div class="flex justify-between text-sm mb-1">
              <span>后端开发</span>
              <span>60%</span>
            </div>
            <div class="w-full bg-muted rounded-full h-2">
              <div class="bg-yellow-500 h-2 rounded-full w-3/5"></div>
            </div>
          </div>
        </div>
      </div>
    </Card>
    
    <!-- 系统状态卡片 -->
    <Card variant="ghost">
      <div class="p-6">
        <h3 class="text-lg font-semibold mb-4">系统状态</h3>
        <div class="space-y-3">
          <div class="flex items-center justify-between">
            <div class="flex items-center space-x-2">
              <div class="w-2 h-2 bg-green-500 rounded-full"></div>
              <span class="text-sm">API 服务</span>
            </div>
            <span class="text-sm text-green-600">正常</span>
          </div>
          <div class="flex items-center justify-between">
            <div class="flex items-center space-x-2">
              <div class="w-2 h-2 bg-green-500 rounded-full"></div>
              <span class="text-sm">数据库</span>
            </div>
            <span class="text-sm text-green-600">正常</span>
          </div>
          <div class="flex items-center justify-between">
            <div class="flex items-center space-x-2">
              <div class="w-2 h-2 bg-yellow-500 rounded-full"></div>
              <span class="text-sm">CDN</span>
            </div>
            <span class="text-sm text-yellow-600">延迟</span>
          </div>
          <div class="flex items-center justify-between">
            <div class="flex items-center space-x-2">
              <div class="w-2 h-2 bg-green-500 rounded-full"></div>
              <span class="text-sm">监控系统</span>
            </div>
            <span class="text-sm text-green-600">正常</span>
          </div>
        </div>
      </div>
    </Card>
  </div>
  <` + `/template>`
</script>

<template>
  <div class="space-y-8">
    <!-- 页面标题 -->
    <div class="space-y-2">
      <h1 class="text-3xl font-bold text-foreground">
        Card
      </h1>
      <p class="text-lg text-muted-foreground">
        卡片组件，用于展示相关内容的分组容器。使用 slot 实现灵活的内容布局。
      </p>
    </div>

    <!-- 基础用法 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        基础用法
      </h2>
      <p class="text-muted-foreground">
        使用 Card 组件和 slot 创建卡片布局。
      </p>

      <CodePreview :code="basicCode" title="基础用法">
        <Card class="w-[350px]">
          <div class="p-6">
            <h3 class="text-2xl font-semibold leading-none tracking-tight mb-2">
              创建项目
            </h3>
            <p class="text-sm text-muted-foreground mb-4">
              部署您的新项目只需几分钟。
            </p>
            <form>
              <div class="grid w-full items-center gap-4">
                <div class="flex flex-col space-y-1.5">
                  <label for="name" class="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                    项目名称
                  </label>
                  <input
                    id="name"
                    placeholder="我的项目"
                    class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                </div>
              </div>
            </form>
            <div class="flex justify-between mt-6">
              <Button variant="outline">
                取消
              </Button>
              <Button>创建</Button>
            </div>
          </div>
        </Card>
      </CodePreview>
    </section>

    <!-- 样式变体 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        样式变体
      </h2>
      <p class="text-muted-foreground">
        通过 <code class="px-1 py-0.5 bg-muted rounded">variant</code> 属性设置不同的卡片样式。
      </p>

      <CodePreview :code="variantsCode" title="样式变体">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <!-- 默认样式 -->
          <Card>
            <div class="p-6">
              <h3 class="text-2xl font-semibold leading-none tracking-tight mb-2">
                默认样式
              </h3>
              <p class="text-sm text-muted-foreground mb-4">
                标准的卡片样式
              </p>
              <p class="text-sm text-muted-foreground">
                这是默认样式的卡片内容。
              </p>
            </div>
          </Card>

          <!-- 轮廓样式 -->
          <Card variant="outline">
            <div class="p-6">
              <h3 class="text-2xl font-semibold leading-none tracking-tight mb-2">
                轮廓样式
              </h3>
              <p class="text-sm text-muted-foreground mb-4">
                带边框的卡片样式
              </p>
              <p class="text-sm text-muted-foreground">
                这是轮廓样式的卡片内容。
              </p>
            </div>
          </Card>

          <!-- 幽灵样式 -->
          <Card variant="ghost">
            <div class="p-6">
              <h3 class="text-2xl font-semibold leading-none tracking-tight mb-2">
                幽灵样式
              </h3>
              <p class="text-sm text-muted-foreground mb-4">
                无边框的卡片样式
              </p>
              <p class="text-sm text-muted-foreground">
                这是幽灵样式的卡片内容。
              </p>
            </div>
          </Card>
        </div>
      </CodePreview>
    </section>

    <!-- 尺寸变体 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        尺寸变体
      </h2>
      <p class="text-muted-foreground">
        通过 <code class="px-1 py-0.5 bg-muted rounded">size</code> 属性设置不同的卡片尺寸。
      </p>

      <CodePreview :code="sizesCode" title="尺寸变体">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <!-- 小尺寸 -->
          <Card size="sm">
            <div>
              <h3 class="text-2xl font-semibold leading-none tracking-tight mb-2">
                小尺寸
              </h3>
              <p class="text-sm text-muted-foreground mb-4">
                紧凑的卡片样式
              </p>
              <p class="text-sm text-muted-foreground">
                小尺寸卡片内容。
              </p>
            </div>
          </Card>

          <!-- 中等尺寸 -->
          <Card size="md">
            <div>
              <h3 class="text-2xl font-semibold leading-none tracking-tight mb-2">
                中等尺寸
              </h3>
              <p class="text-sm text-muted-foreground mb-4">
                标准的卡片样式
              </p>
              <p class="text-sm text-muted-foreground">
                中等尺寸卡片内容。
              </p>
            </div>
          </Card>

          <!-- 大尺寸 -->
          <Card size="lg">
            <div>
              <h3 class="text-2xl font-semibold leading-none tracking-tight mb-2">
                大尺寸
              </h3>
              <p class="text-sm text-muted-foreground mb-4">
                宽松的卡片样式
              </p>
              <p class="text-sm text-muted-foreground">
                大尺寸卡片内容。
              </p>
            </div>
          </Card>
        </div>
      </CodePreview>
    </section>

    <!-- 实际应用场景 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        实际应用场景
      </h2>
      <p class="text-muted-foreground">
        Card 组件在实际项目中的常见使用方式
      </p>

      <CodePreview :code="useCasesCode" title="实际应用场景">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <!-- 用户资料卡片 -->
          <Card>
            <div class="p-6">
              <div class="flex items-center space-x-4 mb-4">
                <div class="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <span class="text-white font-semibold text-lg">JD</span>
                </div>
                <div>
                  <h3 class="text-lg font-semibold">
                    John Doe
                  </h3>
                  <p class="text-sm text-muted-foreground">
                    前端开发工程师
                  </p>
                </div>
              </div>
              <div class="space-y-2 mb-4">
                <div class="flex justify-between text-sm">
                  <span class="text-muted-foreground">项目数</span>
                  <span class="font-medium">12</span>
                </div>
                <div class="flex justify-between text-sm">
                  <span class="text-muted-foreground">完成率</span>
                  <span class="font-medium text-green-600">95%</span>
                </div>
                <div class="flex justify-between text-sm">
                  <span class="text-muted-foreground">活跃度</span>
                  <span class="font-medium">高</span>
                </div>
              </div>
              <Button variant="outline" size="sm" class="w-full">
                查看详情
              </Button>
            </div>
          </Card>

          <!-- 项目进度卡片 -->
          <Card variant="outline">
            <div class="p-6">
              <div class="flex items-center justify-between mb-4">
                <h3 class="text-lg font-semibold">
                  项目进度
                </h3>
                <span class="text-sm text-muted-foreground">本周</span>
              </div>
              <div class="space-y-3">
                <div>
                  <div class="flex justify-between text-sm mb-1">
                    <span>UI 设计</span>
                    <span>100%</span>
                  </div>
                  <div class="w-full bg-muted rounded-full h-2">
                    <div class="bg-green-500 h-2 rounded-full w-full" />
                  </div>
                </div>
                <div>
                  <div class="flex justify-between text-sm mb-1">
                    <span>前端开发</span>
                    <span>75%</span>
                  </div>
                  <div class="w-full bg-muted rounded-full h-2">
                    <div class="bg-blue-500 h-2 rounded-full w-3/4" />
                  </div>
                </div>
                <div>
                  <div class="flex justify-between text-sm mb-1">
                    <span>后端开发</span>
                    <span>60%</span>
                  </div>
                  <div class="w-full bg-muted rounded-full h-2">
                    <div class="bg-yellow-500 h-2 rounded-full w-3/5" />
                  </div>
                </div>
              </div>
            </div>
          </Card>

          <!-- 系统状态卡片 -->
          <Card variant="ghost">
            <div class="p-6">
              <h3 class="text-lg font-semibold mb-4">
                系统状态
              </h3>
              <div class="space-y-3">
                <div class="flex items-center justify-between">
                  <div class="flex items-center space-x-2">
                    <div class="w-2 h-2 bg-green-500 rounded-full" />
                    <span class="text-sm">API 服务</span>
                  </div>
                  <span class="text-sm text-green-600">正常</span>
                </div>
                <div class="flex items-center justify-between">
                  <div class="flex items-center space-x-2">
                    <div class="w-2 h-2 bg-green-500 rounded-full" />
                    <span class="text-sm">数据库</span>
                  </div>
                  <span class="text-sm text-green-600">正常</span>
                </div>
                <div class="flex items-center justify-between">
                  <div class="flex items-center space-x-2">
                    <div class="w-2 h-2 bg-yellow-500 rounded-full" />
                    <span class="text-sm">CDN</span>
                  </div>
                  <span class="text-sm text-yellow-600">延迟</span>
                </div>
                <div class="flex items-center justify-between">
                  <div class="flex items-center space-x-2">
                    <div class="w-2 h-2 bg-green-500 rounded-full" />
                    <span class="text-sm">监控系统</span>
                  </div>
                  <span class="text-sm text-green-600">正常</span>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </CodePreview>
    </section>

    <!-- API 文档 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        API 文档
      </h2>

      <div class="space-y-6">
        <!-- Card Props -->
        <div>
          <h3 class="text-lg font-semibold mb-3">
            Card Props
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
                    variant
                  </td>
                  <td class="border border-border px-4 py-2">
                    'default' | 'outline' | 'ghost'
                  </td>
                  <td class="border border-border px-4 py-2">
                    'default'
                  </td>
                  <td class="border border-border px-4 py-2">
                    卡片样式变体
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
                    卡片尺寸
                  </td>
                </tr>
                <tr>
                  <td class="border border-border px-4 py-2 font-mono">
                    class
                  </td>
                  <td class="border border-border px-4 py-2">
                    string
                  </td>
                  <td class="border border-border px-4 py-2">
                    ''
                  </td>
                  <td class="border border-border px-4 py-2">
                    自定义 CSS 类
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
                    卡片内容，完全自定义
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
