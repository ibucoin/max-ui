<script setup>
import { ref } from 'vue'
import Select from '@/components/ui/select/Select.vue'
import CodePreview from '@/components/CodePreview.vue'

useHead({
  title: 'Select - Max UI',
})

const selectedValue = ref('')
const selectedFruit = ref('apple')
const selectedCountry = ref('')
const selectedStatus = ref('pending')

const fruits = [
  { label: '苹果', value: 'apple' },
  { label: '香蕉', value: 'banana' },
  { label: '橙子', value: 'orange' },
  { label: '葡萄', value: 'grape' },
  { label: '草莓', value: 'strawberry' },
]

const countries = [
  { label: '中国', value: 'china' },
  { label: '美国', value: 'usa' },
  { label: '日本', value: 'japan' },
  { label: '德国', value: 'germany' },
  { label: '法国', value: 'france', disabled: true },
  { label: '英国', value: 'uk' },
]

const statusOptions = [
  { label: '待处理', value: 'pending' },
  { label: '进行中', value: 'progress' },
  { label: '已完成', value: 'completed' },
  { label: '已取消', value: 'cancelled' },
]

const basicCode = `<script setup>
import { ref } from 'vue'
import Select from '@/components/ui/select/Select.vue'

const selectedValue = ref('')
const options = [
  { label: '苹果', value: 'apple' },
  { label: '香蕉', value: 'banana' },
  { label: '橙子', value: 'orange' },
]
<` + `/script>

<template>
  <Select 
    v-model="selectedValue"
    :options="options"
    placeholder="请选择水果"
  />
<` + `/template>`

const withDefaultCode = `<script setup>
import { ref } from 'vue'
import Select from '@/components/ui/select/Select.vue'

const selectedFruit = ref('apple')
const fruits = [
  { label: '苹果', value: 'apple' },
  { label: '香蕉', value: 'banana' },
  { label: '橙子', value: 'orange' },
]
<` + `/script>

<template>
  <Select 
    v-model="selectedFruit"
    :options="fruits"
    placeholder="请选择水果"
  />
<` + `/template>`

const disabledCode = `<script setup>
import { ref } from 'vue'
import Select from '@/components/ui/select/Select.vue'

const selectedCountry = ref('')
const countries = [
  { label: '中国', value: 'china' },
  { label: '美国', value: 'usa' },
  { label: '法国', value: 'france', disabled: true },
  { label: '英国', value: 'uk' },
]
<` + `/script>

<template>
  <!-- 禁用整个Select -->
  <Select 
    v-model="selectedCountry"
    :options="countries"
    placeholder="选择被禁用"
    disabled
  />
  
  <!-- 禁用某些选项 -->
  <Select 
    v-model="selectedCountry"
    :options="countries"
    placeholder="法国选项被禁用"
  />
<` + `/template>`

const formCode = `<script setup>
import { ref } from 'vue'
import Select from '@/components/ui/select/Select.vue'

const selectedStatus = ref('pending')
const statusOptions = [
  { label: '待处理', value: 'pending' },
  { label: '进行中', value: 'progress' },
  { label: '已完成', value: 'completed' },
]
<` + `/script>

<template>
  <form>
    <Select 
      v-model="selectedStatus"
      :options="statusOptions"
      name="status"
      required
    />
    <button type="submit">提交</button>
  </form>
<` + `/template>`
</script>

<template>
  <div class="space-y-8">
    <!-- 页面标题 -->
    <div class="space-y-2">
      <h1 class="text-3xl font-bold text-foreground">
        Select
      </h1>
      <p class="text-lg text-muted-foreground">
        用于选择的下拉菜单组件，支持键盘导航和无障碍访问。
      </p>
    </div>

    <!-- 基础示例 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        基础用法
      </h2>
      <CodePreview :code="basicCode" title="基础用法">
        <div class="max-w-xs">
          <Select 
            v-model="selectedValue"
            :options="fruits"
            placeholder="请选择水果"
          />
          <p v-if="selectedValue" class="mt-2 text-sm text-muted-foreground">
            已选择: {{ fruits.find(f => f.value === selectedValue)?.label }}
          </p>
        </div>
      </CodePreview>
    </section>

    <!-- 带默认值 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        带默认值
      </h2>
      <CodePreview :code="withDefaultCode" title="带默认值">
        <div class="max-w-xs">
          <Select 
            v-model="selectedFruit"
            :options="fruits"
            placeholder="请选择水果"
          />
          <p class="mt-2 text-sm text-muted-foreground">
            当前选择: {{ fruits.find(f => f.value === selectedFruit)?.label }}
          </p>
        </div>
      </CodePreview>
    </section>

    <!-- 禁用状态 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        禁用状态
      </h2>
      <CodePreview :code="disabledCode" title="禁用状态">
        <div class="space-y-4 max-w-xs">
          <div>
            <label class="block text-sm font-medium mb-2">禁用整个Select</label>
            <Select 
              v-model="selectedCountry"
              :options="countries"
              placeholder="选择被禁用"
              disabled
            />
          </div>
          
          <div>
            <label class="block text-sm font-medium mb-2">禁用某些选项</label>
            <Select 
              v-model="selectedCountry"
              :options="countries"
              placeholder="法国选项被禁用"
            />
            <p v-if="selectedCountry" class="mt-2 text-sm text-muted-foreground">
              已选择: {{ countries.find(c => c.value === selectedCountry)?.label }}
            </p>
          </div>
        </div>
      </CodePreview>
    </section>

    <!-- 表单集成 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        表单集成
      </h2>
      <CodePreview :code="formCode" title="表单集成">
        <div class="max-w-xs">
          <form @submit.prevent="() => alert('提交: ' + selectedStatus)" class="space-y-4">
            <div>
              <label for="status" class="block text-sm font-medium mb-2">状态</label>
              <Select 
                v-model="selectedStatus"
                :options="statusOptions"
                name="status"
                required
              />
            </div>
            <button 
              type="submit"
              class="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90"
            >
              提交
            </button>
          </form>
          <p class="mt-2 text-sm text-muted-foreground">
            当前状态: {{ statusOptions.find(s => s.value === selectedStatus)?.label }}
          </p>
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
            <li>• <code class="px-1 py-0.5 bg-muted rounded">Enter/Space</code> - 打开/关闭下拉菜单</li>
            <li>• <code class="px-1 py-0.5 bg-muted rounded">↑/↓</code> - 选择上一个/下一个选项</li>
            <li>• <code class="px-1 py-0.5 bg-muted rounded">Escape</code> - 关闭下拉菜单</li>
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
      
      <!-- Props -->
      <div class="space-y-4">
        <h3 class="text-xl font-medium">Props</h3>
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
                <td class="px-4 py-3 text-sm text-muted-foreground">选中的值</td>
              </tr>
              <tr class="border-t border-border">
                <td class="px-4 py-3 text-sm">options</td>
                <td class="px-4 py-3 text-sm text-muted-foreground">SelectOption[]</td>
                <td class="px-4 py-3 text-sm text-muted-foreground">[]</td>
                <td class="px-4 py-3 text-sm text-muted-foreground">选项列表</td>
              </tr>
              <tr class="border-t border-border">
                <td class="px-4 py-3 text-sm">placeholder</td>
                <td class="px-4 py-3 text-sm text-muted-foreground">string</td>
                <td class="px-4 py-3 text-sm text-muted-foreground">'请选择...'</td>
                <td class="px-4 py-3 text-sm text-muted-foreground">占位符文本</td>
              </tr>
              <tr class="border-t border-border">
                <td class="px-4 py-3 text-sm">disabled</td>
                <td class="px-4 py-3 text-sm text-muted-foreground">boolean</td>
                <td class="px-4 py-3 text-sm text-muted-foreground">false</td>
                <td class="px-4 py-3 text-sm text-muted-foreground">是否禁用</td>
              </tr>
              <tr class="border-t border-border">
                <td class="px-4 py-3 text-sm">required</td>
                <td class="px-4 py-3 text-sm text-muted-foreground">boolean</td>
                <td class="px-4 py-3 text-sm text-muted-foreground">false</td>
                <td class="px-4 py-3 text-sm text-muted-foreground">是否必填</td>
              </tr>
              <tr class="border-t border-border">
                <td class="px-4 py-3 text-sm">name</td>
                <td class="px-4 py-3 text-sm text-muted-foreground">string</td>
                <td class="px-4 py-3 text-sm text-muted-foreground">-</td>
                <td class="px-4 py-3 text-sm text-muted-foreground">表单字段名</td>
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

      <!-- SelectOption Type -->
      <div class="space-y-4">
        <h3 class="text-xl font-medium">SelectOption 类型</h3>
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
                <td class="px-4 py-3 text-sm">label</td>
                <td class="px-4 py-3 text-sm text-muted-foreground">string</td>
                <td class="px-4 py-3 text-sm text-muted-foreground">显示的文本</td>
              </tr>
              <tr class="border-t border-border">
                <td class="px-4 py-3 text-sm">value</td>
                <td class="px-4 py-3 text-sm text-muted-foreground">string</td>
                <td class="px-4 py-3 text-sm text-muted-foreground">选项的值</td>
              </tr>
              <tr class="border-t border-border">
                <td class="px-4 py-3 text-sm">disabled</td>
                <td class="px-4 py-3 text-sm text-muted-foreground">boolean?</td>
                <td class="px-4 py-3 text-sm text-muted-foreground">是否禁用该选项</td>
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
                <td class="px-4 py-3 text-sm text-muted-foreground">选择变更时触发</td>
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
