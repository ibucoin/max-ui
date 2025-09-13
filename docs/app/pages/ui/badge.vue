<script setup lang="ts">
import CodePreview from '@/components/CodePreview.vue'
import Badge from '@/components/ui/badge/Badge.vue'

useHead({
  title: 'Badge - Max UI',
})

// 代码示例
const basicCode = `<script setup>
import Badge from '@/components/ui/badge/Badge.vue'
<\/script>

<template>
  <Badge>Badge</Badge>
</template>`

const variantsCode = `<script setup>
import Badge from '@/components/ui/badge/Badge.vue'
<\/script>

<template>
  <div class="flex flex-wrap gap-2">
    <Badge>Default</Badge>
    <Badge variant="secondary">Secondary</Badge>
    <Badge variant="destructive">Destructive</Badge>
    <Badge variant="outline">Outline</Badge>
    <Badge variant="premium">Premium</Badge>
  </div>
</template>`

const sizesCode = `<script setup>
import Badge from '@/components/ui/badge/Badge.vue'
<\/script>

<template>
  <div class="flex items-center gap-2">
    <Badge size="sm">Small</Badge>
    <Badge size="md">Medium</Badge>
    <Badge size="lg">Large</Badge>
  </div>
</template>`

const useCasesCode = `<script setup>
import Badge from '@/components/ui/badge/Badge.vue'
<\/script>

<template>
  <div class="space-y-4">
    <!-- 状态标签 -->
    <div class="flex gap-2">
      <Badge variant="secondary">草稿</Badge>
      <Badge>已发布</Badge>
      <Badge variant="destructive">已删除</Badge>
    </div>
    
    <!-- 数量标签 -->
    <div class="flex items-center gap-2">
      <span>消息</span>
      <Badge variant="destructive">99+</Badge>
    </div>
    
    <!-- 标签分类 -->
    <div class="flex flex-wrap gap-2">
      <Badge variant="outline">Vue.js</Badge>
      <Badge variant="outline">TypeScript</Badge>
      <Badge variant="outline">Nuxt</Badge>
      <Badge variant="premium">Pro</Badge>
    </div>
  </div>
</template>`

const customStyleCode = `<script setup>
import Badge from '@/components/ui/badge/Badge.vue'
<\/script>

<template>
  <div class="flex flex-wrap gap-2">
    <Badge class="bg-blue-500 text-white hover:bg-blue-600">
      自定义蓝色
    </Badge>
    <Badge class="bg-green-500 text-white hover:bg-green-600">
      自定义绿色
    </Badge>
    <Badge class="bg-yellow-500 text-black hover:bg-yellow-600">
      自定义黄色
    </Badge>
  </div>
</template>`
</script>

<template>
  <div class="max-w-4xl mx-auto p-6 space-y-8">
    <div>
      <h1 class="text-3xl font-bold">
        Badge 徽章
      </h1>
      <p class="text-muted-foreground mt-2">
        用于显示状态、标签或者数量的小型标识组件
      </p>
    </div>

    <div class="space-y-8">
      <!-- 基础用法 -->
      <section class="space-y-4">
        <div>
          <h2 class="text-xl font-semibold">
            基础用法
          </h2>
          <p class="text-sm text-muted-foreground mt-2">
            最简单的徽章用法
          </p>
        </div>

        <CodePreview :code="basicCode">
          <Badge>Badge</Badge>
        </CodePreview>
      </section>

      <!-- 不同变体 -->
      <section class="space-y-4">
        <div>
          <h2 class="text-xl font-semibold">
            不同变体
          </h2>
          <p class="text-sm text-muted-foreground mt-2">
            Badge 支持多种预设的颜色变体
          </p>
        </div>

        <CodePreview :code="variantsCode">
          <div class="flex flex-wrap gap-2">
            <Badge>Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="destructive">Destructive</Badge>
            <Badge variant="outline">Outline</Badge>
            <Badge variant="premium">Premium</Badge>
          </div>
        </CodePreview>
      </section>

      <!-- 不同尺寸 -->
      <section class="space-y-4">
        <div>
          <h2 class="text-xl font-semibold">
            不同尺寸
          </h2>
          <p class="text-sm text-muted-foreground mt-2">
            Badge 支持三种尺寸：small、medium、large
          </p>
        </div>

        <CodePreview :code="sizesCode">
          <div class="flex items-center gap-2">
            <Badge size="sm">Small</Badge>
            <Badge size="md">Medium</Badge>
            <Badge size="lg">Large</Badge>
          </div>
        </CodePreview>
      </section>

      <!-- 使用场景 -->
      <section class="space-y-4">
        <div>
          <h2 class="text-xl font-semibold">
            常见使用场景
          </h2>
          <p class="text-sm text-muted-foreground mt-2">
            Badge 在实际项目中的常见使用方式
          </p>
        </div>

        <CodePreview :code="useCasesCode">
          <div class="space-y-6">
            <!-- 状态标签 -->
            <div>
              <h3 class="text-sm font-medium mb-2">状态标签</h3>
              <div class="flex gap-2">
                <Badge variant="secondary">草稿</Badge>
                <Badge>已发布</Badge>
                <Badge variant="destructive">已删除</Badge>
              </div>
            </div>
            
            <!-- 数量标签 -->
            <div>
              <h3 class="text-sm font-medium mb-2">数量提醒</h3>
              <div class="flex items-center gap-2">
                <span>消息</span>
                <Badge variant="destructive">99+</Badge>
              </div>
            </div>
            
            <!-- 标签分类 -->
            <div>
              <h3 class="text-sm font-medium mb-2">技术标签</h3>
              <div class="flex flex-wrap gap-2">
                <Badge variant="outline">Vue.js</Badge>
                <Badge variant="outline">TypeScript</Badge>
                <Badge variant="outline">Nuxt</Badge>
                <Badge variant="premium">Pro</Badge>
              </div>
            </div>
          </div>
        </CodePreview>
      </section>

      <!-- 自定义样式 -->
      <section class="space-y-4">
        <div>
          <h2 class="text-xl font-semibold">
            自定义样式
          </h2>
          <p class="text-sm text-muted-foreground mt-2">
            通过 class 属性可以覆盖默认样式，实现自定义颜色
          </p>
        </div>

        <CodePreview :code="customStyleCode">
          <div class="flex flex-wrap gap-2">
            <Badge class="bg-blue-500 text-white hover:bg-blue-600">
              自定义蓝色
            </Badge>
            <Badge class="bg-green-500 text-white hover:bg-green-600">
              自定义绿色
            </Badge>
            <Badge class="bg-yellow-500 text-black hover:bg-yellow-600">
              自定义黄色
            </Badge>
          </div>
        </CodePreview>
      </section>

      <!-- API 参考 -->
      <section class="space-y-4">
        <div>
          <h2 class="text-xl font-semibold">
            API 参考
          </h2>
          <p class="text-sm text-muted-foreground mt-2">
            Badge 组件的属性配置
          </p>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full border border-border rounded-lg">
            <thead>
              <tr class="border-b border-border bg-muted/50">
                <th class="text-left p-3 font-medium">属性</th>
                <th class="text-left p-3 font-medium">类型</th>
                <th class="text-left p-3 font-medium">默认值</th>
                <th class="text-left p-3 font-medium">说明</th>
              </tr>
            </thead>
            <tbody>
              <tr class="border-b border-border">
                <td class="p-3 font-mono">variant</td>
                <td class="p-3">'default' | 'secondary' | 'destructive' | 'outline' | 'premium'</td>
                <td class="p-3">'default'</td>
                <td class="p-3">徽章的样式变体</td>
              </tr>
              <tr class="border-b border-border">
                <td class="p-3 font-mono">size</td>
                <td class="p-3">'sm' | 'md' | 'lg'</td>
                <td class="p-3">'md'</td>
                <td class="p-3">徽章的尺寸</td>
              </tr>
              <tr class="border-b border-border">
                <td class="p-3 font-mono">class</td>
                <td class="p-3">string</td>
                <td class="p-3">-</td>
                <td class="p-3">自定义 CSS 类名</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="mt-6">
          <h3 class="text-lg font-medium mb-3">
            变体说明
          </h3>
          <div class="space-y-2">
            <div class="flex items-center gap-3">
              <Badge>default</Badge>
              <span class="text-sm text-muted-foreground">默认的主要样式，使用主题色</span>
            </div>
            <div class="flex items-center gap-3">
              <Badge variant="secondary">secondary</Badge>
              <span class="text-sm text-muted-foreground">次要样式，使用灰色调</span>
            </div>
            <div class="flex items-center gap-3">
              <Badge variant="destructive">destructive</Badge>
              <span class="text-sm text-muted-foreground">危险/错误样式，使用红色</span>
            </div>
            <div class="flex items-center gap-3">
              <Badge variant="outline">outline</Badge>
              <span class="text-sm text-muted-foreground">边框样式，只有边框无背景</span>
            </div>
            <div class="flex items-center gap-3">
              <Badge variant="premium">premium</Badge>
              <span class="text-sm text-muted-foreground">高级样式，使用渐变色</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>
