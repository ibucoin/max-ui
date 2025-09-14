<script setup>
import Button from '~/components/ui/button/Button.vue'
import CodePreview from '~/components/CodePreview.vue'



useHead({
  title: 'Button - Max UI',
})

const codeExample = `<script setup>
import Button from '~/components/ui/button/Button.vue'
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

const iconButtonCode = `<!-- 图标按钮 -->
<Button size="icon" variant="default">
  <div class="i-lucide-plus" />
<` + `/Button>
<Button size="icon" variant="outline">
  <div class="i-lucide-search" />
<` + `/Button>
<Button size="icon" variant="ghost">
  <div class="i-lucide-heart" />
<` + `/Button>
<Button size="icon" variant="destructive">
  <div class="i-lucide-trash-2" />
<` + `/Button>

<!-- 带文字的图标按钮 -->
<Button variant="default">
  <div class="i-lucide-download mr-2" />
  Download
<` + `/Button>
<Button variant="outline">
  <div class="i-lucide-external-link mr-2" />
  External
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
      <CodePreview :code="codeExample" title="基础用法">
        <div class="flex gap-4">
          <Button>Default Button</Button>
          <Button variant="secondary">
            Secondary
          </Button>
          <Button variant="outline">
            Outline
          </Button>
        </div>
      </CodePreview>
    </section>

    <!-- 变体展示 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        按钮变体
      </h2>
      <CodePreview :code="variantCode" title="不同变体">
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
      </CodePreview>
    </section>

    <!-- 尺寸展示 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        按钮尺寸
      </h2>
      <CodePreview :code="sizeCode" title="不同尺寸">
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
          <Button size="icon">
            <div class="i-lucide-plus" />
          </Button>
        </div>
      </CodePreview>
    </section>

    <!-- 图标按钮展示 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        图标按钮
      </h2>
      <CodePreview :code="iconButtonCode" title="图标按钮">
        <div class="space-y-4">
          <!-- 纯图标按钮 -->
          <div>
            <h3 class="text-sm font-medium text-foreground mb-3">纯图标按钮</h3>
            <div class="flex items-center gap-4">
              <Button size="icon" variant="default">
                <div class="i-lucide-plus" />
              </Button>
              <Button size="icon" variant="outline">
                <div class="i-lucide-search" />
              </Button>
              <Button size="icon" variant="ghost">
                <div class="i-lucide-heart" />
              </Button>
              <Button size="icon" variant="destructive">
                <div class="i-lucide-trash-2" />
              </Button>
            </div>
          </div>
          
          <!-- 带文字的图标按钮 -->
          <div>
            <h3 class="text-sm font-medium text-foreground mb-3">带文字的图标按钮</h3>
            <div class="flex items-center gap-4">
              <Button variant="default">
                <div class="i-lucide-download mr-2" />
                Download
              </Button>
              <Button variant="outline">
                <div class="i-lucide-external-link mr-2" />
                External
              </Button>
            </div>
          </div>
        </div>
      </CodePreview>
    </section>

    <!-- 状态展示 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        按钮状态
      </h2>
      <CodePreview code="<Button>Normal</Button>
<Button disabled>Disabled</Button>
<Button as='a' href='#' variant='outline'>As Link</Button>" title="不同状态">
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
