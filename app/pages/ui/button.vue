<script setup>
import Button from '@/components/ui/button/Button.vue'

useHead({
  title: 'Button - Max UI',
})

const codeExample = `<script setup>
import Button from '@/components/ui/button/Button.vue'
  <` + `/script>

<template>
  <Button>Click me<` + `/Button>
  <Button variant="secondary">Secondary<` + `/Button>
  <Button variant="outline">Outline<` + `/Button>
  <` + `/template>`

const variantCode = `<!-- 不同变体 -->
  <Button variant="default">Default<` + `/Button>
  <Button variant="secondary">Secondary<` + `/Button>
  <Button variant="outline">Outline<` + `/Button>
  <Button variant="ghost">Ghost<` + `/Button>
  <Button variant="link">Link<` + `/Button>
  <Button variant="destructive">Destructive<` + `/Button>`

const sizeCode = `<!-- 不同尺寸 -->
  <Button size="sm">Small<` + `/Button>
  <Button size="default">Default<` + `/Button>
  <Button size="lg">Large<` + `/Button>
<Button size="icon">
  <Icon name="lucide:plus" />
  <` + `/Button>`
</script>

<template>
  <div class="space-y-8">
    <!-- 页面标题 -->
    <div class="space-y-2">
      <h1 class="text-3xl font-bold text-foreground">
        Button
      </h1>
      <p class="text-lg text-muted-foreground">
        用于触发操作的按钮组件，支持多种变体和尺寸。
      </p>
    </div>

    <!-- 基础示例 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        基础用法
      </h2>
      <div class="p-6 border border-border rounded-lg bg-background">
        <div class="flex gap-4">
          <Button>Default Button</Button>
          <Button variant="secondary">
            Secondary
          </Button>
          <Button variant="outline">
            Outline
          </Button>
        </div>
      </div>
      <details class="mt-4">
        <summary class="cursor-pointer text-sm font-medium text-muted-foreground hover:text-foreground">
          查看代码
        </summary>
        <pre class="mt-2 p-4 bg-muted rounded-md text-sm overflow-x-auto"><code>{{ codeExample }}</code></pre>
      </details>
    </section>

    <!-- 变体展示 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        按钮变体
      </h2>
      <div class="p-6 border border-border rounded-lg bg-background">
        <div class="flex flex-wrap gap-4">
          <Button variant="default">
            Default
          </Button>
          <Button variant="secondary">
            Secondary
          </Button>
          <Button variant="outline">
            Outline
          </Button>
          <Button variant="ghost">
            Ghost
          </Button>
          <Button variant="link">
            Link
          </Button>
          <Button variant="destructive">
            Destructive
          </Button>
        </div>
      </div>
      <details class="mt-4">
        <summary class="cursor-pointer text-sm font-medium text-muted-foreground hover:text-foreground">
          查看代码
        </summary>
        <pre class="mt-2 p-4 bg-muted rounded-md text-sm overflow-x-auto"><code>{{ variantCode }}</code></pre>
      </details>
    </section>

    <!-- 尺寸展示 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        按钮尺寸
      </h2>
      <div class="p-6 border border-border rounded-lg bg-background">
        <div class="flex items-center gap-4">
          <Button size="sm">
            Small
          </Button>
          <Button size="default">
            Default
          </Button>
          <Button size="lg">
            Large
          </Button>
          <Button size="icon" class="i-lucide-plus" />
        </div>
      </div>
      <details class="mt-4">
        <summary class="cursor-pointer text-sm font-medium text-muted-foreground hover:text-foreground">
          查看代码
        </summary>
        <pre class="mt-2 p-4 bg-muted rounded-md text-sm overflow-x-auto"><code>{{ sizeCode }}</code></pre>
      </details>
    </section>

    <!-- 状态展示 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        按钮状态
      </h2>
      <div class="p-6 border border-border rounded-lg bg-background">
        <div class="flex flex-wrap gap-4">
          <Button>
            Normal
          </Button>
          <Button disabled>
            Disabled
          </Button>
          <Button as="a" href="#" variant="outline">
            As Link
          </Button>
        </div>
      </div>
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
                'default' | 'secondary' | 'outline' | 'ghost' | 'link' | 'destructive'
              </td>
              <td class="px-4 py-3 text-sm text-muted-foreground">
                'default'
              </td>
              <td class="px-4 py-3 text-sm text-muted-foreground">
                按钮变体
              </td>
            </tr>
            <tr class="border-t border-border">
              <td class="px-4 py-3 text-sm">
                size
              </td>
              <td class="px-4 py-3 text-sm text-muted-foreground">
                'default' | 'sm' | 'lg' | 'icon'
              </td>
              <td class="px-4 py-3 text-sm text-muted-foreground">
                'default'
              </td>
              <td class="px-4 py-3 text-sm text-muted-foreground">
                按钮尺寸
              </td>
            </tr>
            <tr class="border-t border-border">
              <td class="px-4 py-3 text-sm">
                as
              </td>
              <td class="px-4 py-3 text-sm text-muted-foreground">
                string
              </td>
              <td class="px-4 py-3 text-sm text-muted-foreground">
                'button'
              </td>
              <td class="px-4 py-3 text-sm text-muted-foreground">
                渲染的HTML元素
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
