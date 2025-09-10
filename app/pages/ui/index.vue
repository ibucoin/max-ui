<script setup>
import { ref } from 'vue'
import Button from '@/components/ui/button/Button.vue'
import Dialog from '@/components/ui/dialog/Dialog.vue'
import Input from '@/components/ui/input/Input.vue'
import Select from '@/components/ui/select/Select.vue'
import Tabs from '@/components/ui/tabs/Tabs.vue'
import Panel from '@/components/ui/panel/Panel.vue'
import { Card } from '@/components/ui/card'
import { InfiniteScroll } from '@/components/ui/infinite-scroll'
import Loading from '@/components/ui/loading/Loading.vue'
import Form from '@/components/ui/form/Form.vue'
import FormItem from '@/components/ui/form/FormItem.vue'

const dialogPreview = ref(false)
const activeTab = ref('tab1')
const activePanel = ref('overview')

// 表单数据
const formData = ref({
  name: '',
  email: '',
})

const validationRules = {
  name: { required: true, message: '请输入姓名' },
  email: { required: true, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: '请输入有效邮箱' },
}

useHead({
  title: 'Max UI - 现代化的 Vue 3 组件库',
})
</script>

<template>
  <div class="space-y-8">
    <!-- 欢迎部分 -->
    <div class="text-center space-y-4">
      <h1 class="text-4xl font-bold text-foreground">
        Max UI
      </h1>
      <p class="text-xl text-muted-foreground max-w-2xl mx-auto">
        基于 Vue 3 和 UnoCSS 构建的现代化组件库，提供优雅的设计和出色的开发体验。
      </p>
      <div class="flex justify-center gap-4 mt-6">
        <Button as="a" href="/ui/button" size="lg">
          开始使用
        </Button>
        <Button variant="outline" size="lg">
          查看文档
        </Button>
      </div>
    </div>

    <!-- 特性介绍 -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
      <div class="p-6 border border-border rounded-lg bg-background">
        <div class="mb-4">
          <div class="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
            <div class="i-lucide-zap text-2xl text-primary" />
          </div>
        </div>
        <h3 class="text-lg font-semibold text-foreground mb-2">
          高性能
        </h3>
        <p class="text-muted-foreground">
          基于 UnoCSS 的原子化 CSS，按需生成样式，确保最小的打包体积。
        </p>
      </div>

      <div class="p-6 border border-border rounded-lg bg-background">
        <div class="mb-4">
          <div class="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
            <div class="i-lucide-palette text-2xl text-primary" />
          </div>
        </div>
        <h3 class="text-lg font-semibold text-foreground mb-2">
          可定制
        </h3>
        <p class="text-muted-foreground">
          灵活的主题系统，支持 CSS 变量，可以轻松定制颜色和样式。
        </p>
      </div>

      <div class="p-6 border border-border rounded-lg bg-background">
        <div class="mb-4">
          <div class="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
            <div class="i-lucide-code-2 text-2xl text-primary" />
          </div>
        </div>
        <h3 class="text-lg font-semibold text-foreground mb-2">
          TypeScript
        </h3>
        <p class="text-muted-foreground">
          完整的 TypeScript 支持，提供良好的类型安全和开发体验。
        </p>
      </div>
    </div>

    <!-- 快速预览 -->
    <div class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        组件预览
      </h2>
      <div class="p-6 border border-border rounded-lg bg-background">
        <div class="space-y-6">
          <!-- Button 组件预览 -->
          <div>
            <h3 class="text-lg font-medium text-foreground mb-3">
              Button 按钮
            </h3>
            <div class="flex flex-wrap gap-3">
              <Button>Default</Button>
              <Button variant="secondary">
                Secondary
              </Button>
              <Button variant="outline">
                Outline
              </Button>
              <Button variant="ghost">
                Ghost
              </Button>
              <Button variant="destructive">
                Destructive
              </Button>
            </div>
          </div>

          <!-- Input 组件预览 -->
          <div>
            <h3 class="text-lg font-medium text-foreground mb-3">
              Input 输入框
            </h3>
            <div class="flex flex-col gap-3 max-w-sm">
              <Input placeholder="默认输入框" />
              <Input size="sm" placeholder="小尺寸输入框" />
              <Input variant="error" placeholder="错误状态输入框" />
            </div>
          </div>

          <!-- Select 组件预览 -->
          <div>
            <h3 class="text-lg font-medium text-foreground mb-3">
              Select 选择器
            </h3>
            <div class="max-w-sm">
              <Select 
                :options="[
                  { label: '苹果', value: 'apple' },
                  { label: '香蕉', value: 'banana' },
                  { label: '橙子', value: 'orange' },
                ]"
                placeholder="请选择水果"
              />
            </div>
          </div>

          <!-- Tabs 组件预览 -->
          <div>
            <h3 class="text-lg font-medium text-foreground mb-3">
              Tabs 标签页
            </h3>
            <div class="max-w-sm">
              <Tabs 
                v-model="activeTab"
                :tabs="[
                  { value: 'tab1', label: 'Tab 1' },
                  { value: 'tab2', label: 'Tab 2' },
                  { value: 'tab3', label: 'Tab 3' },
                ]"
              >
                <template #default="{ activeTab }">
                  <div v-if="activeTab === 'tab1'" class="p-3 text-sm text-muted-foreground">
                    Tab 1 内容
                  </div>
                  <div v-if="activeTab === 'tab2'" class="p-3 text-sm text-muted-foreground">
                    Tab 2 内容
                  </div>
                  <div v-if="activeTab === 'tab3'" class="p-3 text-sm text-muted-foreground">
                    Tab 3 内容
                  </div>
                </template>
              </Tabs>
            </div>
          </div>

          <!-- Panel 组件预览 -->
          <div>
            <h3 class="text-lg font-medium text-foreground mb-3">
              Panel 面板
            </h3>
            <div class="max-w-sm">
              <Panel 
                v-model="activePanel"
                :items="[
                  { value: 'overview', label: '概览' },
                  { value: 'details', label: '详情' },
                ]"
              >
                <template #default="{ activePanel }">
                  <div v-if="activePanel === 'overview'" class="p-3 text-sm text-muted-foreground">
                    概览内容
                  </div>
                  <div v-if="activePanel === 'details'" class="p-3 text-sm text-muted-foreground">
                    详情内容
                  </div>
                </template>
              </Panel>
            </div>
          </div>

          <!-- Card 组件预览 -->
          <div>
            <h3 class="text-lg font-medium text-foreground mb-3">
              Card 卡片
            </h3>
            <div class="max-w-sm">
              <Card>
                <div class="p-6">
                  <h3 class="text-2xl font-semibold leading-none tracking-tight mb-2">
                    项目统计
                  </h3>
                  <p class="text-sm text-muted-foreground mb-4">
                    本月数据概览
                  </p>
                  <div class="space-y-2">
                    <div class="flex justify-between">
                      <span class="text-sm">总项目</span>
                      <span class="text-sm font-medium">12</span>
                    </div>
                    <div class="flex justify-between">
                      <span class="text-sm">已完成</span>
                      <span class="text-sm font-medium">8</span>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          <!-- Loading 组件预览 -->
          <div>
            <h3 class="text-lg font-medium text-foreground mb-3">
              Loading 加载
            </h3>
            <div class="flex items-center space-x-6">
              <div class="text-center">
                <Loading type="spinner" size="sm" />
                <p class="text-xs text-muted-foreground mt-1">Spinner</p>
              </div>
              <div class="text-center">
                <Loading type="dots" size="sm" />
                <p class="text-xs text-muted-foreground mt-1">Dots</p>
              </div>
              <div class="text-center">
                <Loading type="pulse" size="sm" />
                <p class="text-xs text-muted-foreground mt-1">Pulse</p>
              </div>
              <div class="text-center">
                <Loading type="bars" size="sm" />
                <p class="text-xs text-muted-foreground mt-1">Bars</p>
              </div>
            </div>
          </div>

          <!-- Infinite Scroll 组件预览 -->
          <div>
            <h3 class="text-lg font-medium text-foreground mb-3">
              Infinite Scroll 无限滚动
            </h3>
            <div class="max-w-sm">
              <InfiniteScroll
                :load-function="async (page, pageSize) => {
                  await new Promise(resolve => setTimeout(resolve, 500))
                  const start = (page - 1) * pageSize + 1
                  return Array.from({ length: Math.min(pageSize, 3) }, (_, i) => ({
                    id: start + i,
                    title: `项目 ${start + i}`
                  }))
                }"
                :page-size="3"
                height="200px"
                :immediate="false"
              >
                <template #item="{ item }">
                  <div class="p-2 text-sm border-b border-border last:border-b-0">
                    {{ item.title }}
                  </div>
                </template>
              </InfiniteScroll>
            </div>
          </div>

          <!-- Dialog 组件预览 -->
          <div>
            <h3 class="text-lg font-medium text-foreground mb-3">
              Dialog 对话框
            </h3>
            <div class="flex flex-wrap gap-3">
              <Dialog
                v-model="dialogPreview"
                title="组件预览"
                description="这是一个 Dialog 组件的简单预览示例"
                size="sm"
              >
                <template #trigger="{ open }">
                  <Button variant="outline" @click="open">
                    打开对话框
                  </Button>
                </template>

                <p class="text-sm text-muted-foreground">
                  Dialog 组件支持多种尺寸、变体和自定义选项，非常灵活易用。
                </p>

                <template #footer>
                  <Button variant="secondary" @click="dialogPreview = false">
                    取消
                  </Button>
                  <Button @click="dialogPreview = false">
                    确定
                  </Button>
                </template>
              </Dialog>

              <Button as="a" href="/ui/dialog" variant="ghost" size="sm">
                查看更多示例 →
              </Button>
            </div>
          </div>

          <!-- Form 组件预览 -->
          <div>
            <h3 class="text-lg font-medium text-foreground mb-3">
              Form 表单
            </h3>
            <div class="max-w-sm">
              <Form
                v-model="formData"
                :validation-rules="validationRules"
                @submit="() => {}"
              >
                <FormItem name="name" label="姓名" required>
                  <template #default="{ handleChange, handleBlur }">
                    <Input
                      :model-value="formData.name"
                      @update:model-value="(value) => handleChange(value)"
                      @blur="handleBlur"
                      placeholder="请输入姓名"
                    />
                  </template>
                </FormItem>
                <FormItem name="email" label="邮箱" required>
                  <template #default="{ handleChange, handleBlur }">
                    <Input
                      :model-value="formData.email"
                      @update:model-value="(value) => handleChange(value)"
                      @blur="handleBlur"
                      type="email"
                      placeholder="请输入邮箱"
                    />
                  </template>
                </FormItem>
                <Button type="submit" class="w-full" size="sm">
                  提交
                </Button>
              </Form>
            </div>
          </div>

          <!-- Loading 组件详细链接 -->
          <div>
            <h3 class="text-lg font-medium text-foreground mb-3">
              Loading 加载组件
            </h3>
            <div class="flex flex-wrap gap-3">
              <Button as="a" href="/ui/loading" variant="outline">
                查看 Loading 组件详情
              </Button>
            </div>
          </div>

          <!-- 即将推出 -->
          <div>
            <h3 class="text-lg font-medium text-foreground mb-3">
              即将推出
            </h3>
            <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div class="p-4 border border-dashed border-border rounded-lg text-center">
                <div class="i-lucide-menu text-2xl text-muted-foreground mb-2" />
                <span class="text-sm text-muted-foreground">Menu</span>
              </div>
              <div class="p-4 border border-dashed border-border rounded-lg text-center">
                <div class="i-lucide-table text-2xl text-muted-foreground mb-2" />
                <span class="text-sm text-muted-foreground">Table</span>
              </div>
              <div class="p-4 border border-dashed border-border rounded-lg text-center">
                <div class="i-lucide-layout text-2xl text-muted-foreground mb-2" />
                <span class="text-sm text-muted-foreground">Layout</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 开始使用 -->
    <div class="text-center space-y-4 pt-8">
      <h2 class="text-2xl font-semibold text-foreground">
        开始探索
      </h2>
      <p class="text-muted-foreground">
        点击左侧导航栏中的组件名称，查看详细的使用示例和 API 文档。
      </p>
      <div class="flex gap-4 justify-center">
        <Button as="a" href="/ui/button">
          查看 Button 组件
        </Button>
        <Button as="a" href="/ui/dialog" variant="outline">
          查看 Dialog 组件
        </Button>
      </div>
    </div>
  </div>
</template>
