<script setup lang="ts">
import { ref } from 'vue'
import CodePreview from '~/components/CodePreview.vue'
import Checkbox from '~/components/ui/checkbox/Checkbox.vue'
import Label from '~/components/ui/label/Label.vue'

useHead({
  title: 'Checkbox - Max UI',
})

// 响应式状态
const basicChecked = ref(false)
const disabledChecked = ref(true)
const disabledUnchecked = ref(false)
const formData = ref({
  terms: false,
  newsletter: true,
  marketing: false,
})


// 代码示例
const basicCode = `<script setup>
import { ref } from 'vue'
import Checkbox from '~/components/ui/checkbox/Checkbox.vue'

const checked = ref(false)
<\/script>

<template>
  <Checkbox v-model="checked" id="basic" />
</template>`

const withLabelCode = `<script setup>
import { ref } from 'vue'
import Checkbox from '~/components/ui/checkbox/Checkbox.vue'
import Label from '~/components/ui/label/Label.vue'

const checked = ref(false)
<\/script>

<template>
  <div class="flex items-center space-x-2">
    <Checkbox v-model="checked" id="terms" />
    <Label for="terms" class="text-sm font-medium">
      Accept terms and conditions
    </Label>
  </div>
</template>`

const disabledCode = `<script setup>
import Checkbox from '~/components/ui/checkbox/Checkbox.vue'
import Label from '~/components/ui/label/Label.vue'
<\/script>

<template>
  <div class="space-y-3">
    <!-- 禁用已选中 -->
    <div class="flex items-center space-x-2">
      <Checkbox :model-value="true" disabled id="disabled-checked" />
      <Label for="disabled-checked" class="text-sm">
        Disabled (checked)
      </Label>
    </div>
    
    <!-- 禁用未选中 -->
    <div class="flex items-center space-x-2">
      <Checkbox :model-value="false" disabled id="disabled-unchecked" />
      <Label for="disabled-unchecked" class="text-sm">
        Disabled (unchecked)
      </Label>
    </div>
  </div>
</template>`


const formCode = `<script setup>
import { ref } from 'vue'
import Checkbox from '~/components/ui/checkbox/Checkbox.vue'
import Label from '~/components/ui/label/Label.vue'

const formData = ref({
  terms: false,
  newsletter: true,
  marketing: false,
})

function handleSubmit() {
  console.log('Form data:', formData.value)
}
<\/script>

<template>
  <form @submit.prevent="handleSubmit" class="space-y-4">
    <div class="space-y-3">
      <div class="flex items-center space-x-2">
        <Checkbox v-model="formData.terms" id="form-terms" required />
        <Label for="form-terms" class="text-sm">
          I agree to the terms and conditions *
        </Label>
      </div>
      
      <div class="flex items-center space-x-2">
        <Checkbox v-model="formData.newsletter" id="form-newsletter" />
        <Label for="form-newsletter" class="text-sm">
          Subscribe to newsletter
        </Label>
      </div>
      
      <div class="flex items-center space-x-2">
        <Checkbox v-model="formData.marketing" id="form-marketing" />
        <Label for="form-marketing" class="text-sm">
          Receive marketing emails
        </Label>
      </div>
    </div>
    
    <button type="submit" class="px-4 py-2 bg-primary text-primary-foreground rounded-md">
      Submit
    </button>
  </form>
</template>`
</script>

<template>
  <div class="max-w-4xl mx-auto p-6 space-y-8">
    <div>
      <h1 class="text-3xl font-bold">
        Checkbox 复选框
      </h1>
      <p class="text-muted-foreground mt-2">
        允许用户选择一个或多个选项的输入控件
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
            最简单的复选框用法
          </p>
        </div>

        <CodePreview :code="basicCode">
          <div class="flex items-center space-x-2">
            <Checkbox v-model="basicChecked" id="basic" />
            <Label for="basic" class="text-sm">
              当前状态: {{ basicChecked ? '已选中' : '未选中' }}
            </Label>
          </div>
        </CodePreview>
      </section>

      <!-- 带标签 -->
      <section class="space-y-4">
        <div>
          <h2 class="text-xl font-semibold">
            带标签的复选框
          </h2>
          <p class="text-sm text-muted-foreground mt-2">
            使用 Label 组件来提供更好的可访问性
          </p>
        </div>

        <CodePreview :code="withLabelCode">
          <div class="flex items-center space-x-2">
            <Checkbox v-model="formData.terms" id="terms" />
            <Label for="terms" class="text-sm font-medium">
              Accept terms and conditions
            </Label>
          </div>
        </CodePreview>
      </section>

      <!-- 禁用状态 -->
      <section class="space-y-4">
        <div>
          <h2 class="text-xl font-semibold">
            禁用状态
          </h2>
          <p class="text-sm text-muted-foreground mt-2">
            禁用的复选框不能被用户交互
          </p>
        </div>

        <CodePreview :code="disabledCode">
          <div class="space-y-3">
            <div class="flex items-center space-x-2">
              <Checkbox :model-value="true" disabled id="disabled-checked" />
              <Label for="disabled-checked" class="text-sm">
                Disabled (checked)
              </Label>
            </div>
            
            <div class="flex items-center space-x-2">
              <Checkbox :model-value="false" disabled id="disabled-unchecked" />
              <Label for="disabled-unchecked" class="text-sm">
                Disabled (unchecked)
              </Label>
            </div>
          </div>
        </CodePreview>
      </section>


      <!-- 表单集成 -->
      <section class="space-y-4">
        <div>
          <h2 class="text-xl font-semibold">
            表单集成
          </h2>
          <p class="text-sm text-muted-foreground mt-2">
            在表单中使用复选框，支持必填验证
          </p>
        </div>

        <CodePreview :code="formCode">
          <form @submit.prevent="() => {}" class="space-y-4">
            <div class="space-y-3">
              <div class="flex items-center space-x-2">
                <Checkbox v-model="formData.terms" id="form-terms" required />
                <Label for="form-terms" class="text-sm">
                  I agree to the terms and conditions *
                </Label>
              </div>
              
              <div class="flex items-center space-x-2">
                <Checkbox v-model="formData.newsletter" id="form-newsletter" />
                <Label for="form-newsletter" class="text-sm">
                  Subscribe to newsletter
                </Label>
              </div>
              
              <div class="flex items-center space-x-2">
                <Checkbox v-model="formData.marketing" id="form-marketing" />
                <Label for="form-marketing" class="text-sm">
                  Receive marketing emails
                </Label>
              </div>
            </div>
            
            <div class="pt-4">
              <p class="text-sm text-muted-foreground">
                当前表单数据: {{ JSON.stringify(formData, null, 2) }}
              </p>
            </div>
          </form>
        </CodePreview>
      </section>

      <!-- API 参考 -->
      <section class="space-y-4">
        <div>
          <h2 class="text-xl font-semibold">
            API 参考
          </h2>
          <p class="text-sm text-muted-foreground mt-2">
            Checkbox 组件的属性配置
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
                <td class="p-3 font-mono">modelValue</td>
                <td class="p-3">boolean</td>
                <td class="p-3">false</td>
                <td class="p-3">复选框的选中状态</td>
              </tr>
              <tr class="border-b border-border">
                <td class="p-3 font-mono">id</td>
                <td class="p-3">string</td>
                <td class="p-3">-</td>
                <td class="p-3">复选框的 ID，用于与 label 关联</td>
              </tr>
              <tr class="border-b border-border">
                <td class="p-3 font-mono">name</td>
                <td class="p-3">string</td>
                <td class="p-3">-</td>
                <td class="p-3">表单字段名称</td>
              </tr>
              <tr class="border-b border-border">
                <td class="p-3 font-mono">value</td>
                <td class="p-3">string</td>
                <td class="p-3">-</td>
                <td class="p-3">复选框的值</td>
              </tr>
              <tr class="border-b border-border">
                <td class="p-3 font-mono">disabled</td>
                <td class="p-3">boolean</td>
                <td class="p-3">false</td>
                <td class="p-3">是否禁用</td>
              </tr>
              <tr class="border-b border-border">
                <td class="p-3 font-mono">required</td>
                <td class="p-3">boolean</td>
                <td class="p-3">false</td>
                <td class="p-3">是否必填</td>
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
            事件
          </h3>
          <div class="overflow-x-auto">
            <table class="w-full border border-border rounded-lg">
              <thead>
                <tr class="border-b border-border bg-muted/50">
                  <th class="text-left p-3 font-medium">事件名</th>
                  <th class="text-left p-3 font-medium">参数</th>
                  <th class="text-left p-3 font-medium">说明</th>
                </tr>
              </thead>
              <tbody>
                <tr class="border-b border-border">
                  <td class="p-3 font-mono">update:modelValue</td>
                  <td class="p-3">value: boolean</td>
                  <td class="p-3">选中状态改变时触发</td>
                </tr>
                <tr class="border-b border-border">
                  <td class="p-3 font-mono">change</td>
                  <td class="p-3">value: boolean</td>
                  <td class="p-3">选中状态改变时触发</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>
