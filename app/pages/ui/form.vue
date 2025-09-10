<script setup lang="ts">
import { ref } from 'vue'
import { z } from 'zod'
import CodePreview from '@/components/CodePreview.vue'
import TanStackFormDemo from '@/components/TanStackFormDemo.vue'
import Button from '@/components/ui/button/Button.vue'
import Checkbox from '@/components/ui/checkbox/Checkbox.vue'
import Form from '@/components/ui/form/Form.vue'
import FormItem from '@/components/ui/form/FormItem.vue'
import Input from '@/components/ui/input/Input.vue'


useHead({
  title: 'Form - Max UI',
})

// 登录表单数据
const loginFormData = ref({
  email: '',
  password: '',
  rememberMe: false,
})

// 登录表单 Zod schema
const loginSchema = z.object({
  email: z.string().email('请输入有效的邮箱地址'),
  password: z.string().min(6, '请输入密码'),
  rememberMe: z.boolean(),
})

// 表单提交处理
function handleLoginSubmit(values: any) {
  // eslint-disable-next-line no-console
  console.log('登录表单提交:', values)
  // eslint-disable-next-line no-alert
  alert('登录成功！')
}



// 代码示例
const formWithZodCode = `<script setup>
import { ref } from 'vue'
import { z } from 'zod'
import Form from '@/components/ui/form/Form.vue'
import FormItem from '@/components/ui/form/FormItem.vue'
import Input from '@/components/ui/input/Input.vue'
import Checkbox from '@/components/ui/checkbox/Checkbox.vue'
import Button from '@/components/ui/button/Button.vue'

const formData = ref({
  email: '',
  password: '',
  rememberMe: false,
})

// Zod 验证 schema
const schema = z.object({
  email: z.string().email('请输入有效的邮箱地址'),
  password: z.string().min(1, '请输入密码'),
  rememberMe: z.boolean(),
})

function handleSubmit(values) {
  console.log('表单提交:', values)
}
  <` + `/script>

<template>
  <Form
    v-model="formData"
    :schema="schema"
    @submit="handleSubmit"
    class="space-y-6"
  >
    <FormItem name="email" label="邮箱" required>
      <template #default="{ handleChange, handleBlur }">
        <Input
          :model-value="formData.email"
          @update:model-value="handleChange"
          @blur="handleBlur"
          type="email"
          placeholder="请输入邮箱"
        />
      </template>
    </FormItem>

    <FormItem name="password" label="密码" required>
      <template #default="{ handleChange, handleBlur }">
        <Input
          :model-value="formData.password"
          @update:model-value="handleChange"
          @blur="handleBlur"
          type="password"
          placeholder="请输入密码"
        />
      </template>
    </FormItem>

    <FormItem name="rememberMe">
      <template #default="{ handleChange }">
        <Checkbox
          :model-value="formData.rememberMe"
          @update:model-value="handleChange"
          label="记住我"
        />
      </template>
    </FormItem>

    <Button type="submit" class="w-full">
      登录
    </Button>
  </Form>
  <` + `/template>`

const tanstackFormCode = `<script setup>
import { ref } from 'vue'
import { z } from 'zod'
import { useForm } from '@tanstack/vue-form'
import Input from '@/components/ui/input/Input.vue'
import Checkbox from '@/components/ui/checkbox/Checkbox.vue'
import Button from '@/components/ui/button/Button.vue'

// Zod 验证 schema
const usernameSchema = z.string()
  .min(3, '用户名至少需要3个字符')
  .max(20, '用户名最多20个字符')
  .regex(/^\\w+$/, '用户名只能包含字母、数字和下划线')

const emailSchema = z.string().email('请输入有效的邮箱地址')

const form = useForm({
  defaultValues: {
    username: '',
    email: '',
  },
  onSubmit: async ({ value }) => {
    console.log('表单提交:', value)
  },
})
  <` + `/script>

<template>
  <form @submit.prevent.stop="form.handleSubmit" class="space-y-4">
    <form.Field
      name="username"
      :validators="{ onChange: usernameSchema }"
    >
      <template #default="{ field }">
        <div class="space-y-2">
          <label class="block text-sm font-medium text-foreground">
            用户名 <span class="text-destructive ml-1">*</span>
          </label>
          <Input
            :model-value="field.state.value"
            placeholder="请输入用户名"
            @update:model-value="field.handleChange"
            @blur="field.handleBlur"
          />
          <p v-if="field.state.meta.errors.length > 0" class="text-sm text-destructive">
            {{ field.state.meta.errors[0] }}
          </p>
        </div>
      </template>
    </form.Field>

    <form.Field
      name="email"
      :validators="{ onChange: emailSchema }"
    >
      <template #default="{ field }">
        <div class="space-y-2">
          <label class="block text-sm font-medium text-foreground">
            邮箱 <span class="text-destructive ml-1">*</span>
          </label>
          <Input
            :model-value="field.state.value"
            type="email"
            placeholder="请输入邮箱"
            @update:model-value="field.handleChange"
            @blur="field.handleBlur"
          />
          <p v-if="field.state.meta.errors.length > 0" class="text-sm text-destructive">
            {{ field.state.meta.errors[0] }}
          </p>
        </div>
      </template>
    </form.Field>

    <Button type="submit" class="w-full">
      提交
    </Button>
  </form>
  <` + `/template>`
</script>

<template>
  <div class="space-y-8">
    <!-- 页面标题 -->
    <div class="space-y-2">
      <h1 class="text-3xl font-bold text-foreground">
        Form
      </h1>
      <p class="text-lg text-muted-foreground">
        功能完整的表单组件，支持 Zod 验证、状态管理和自定义样式。
      </p>
    </div>

    <!-- 普通表单 + Zod 演示 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        普通表单 + Zod 验证
      </h2>
      <p class="text-muted-foreground">
        使用 Form 和 FormItem 组件配合 Zod schema 进行验证的登录表单示例。
      </p>

      <CodePreview :code="formWithZodCode" title="登录表单">
        <div class="max-w-md">
          <Form
            v-model="loginFormData"
            :schema="loginSchema"
            class="space-y-6"
            @submit="handleLoginSubmit"
          >
            <FormItem name="email" label="邮箱" required>
              <template #default="{ handleChange, handleBlur }">
                <Input
                  :model-value="loginFormData.email"
                  type="email"
                  placeholder="请输入邮箱"
                  @update:model-value="handleChange"
                  @blur="handleBlur"
                />
              </template>
            </FormItem>

            <FormItem name="password" label="密码" required>
              <template #default="{ handleChange, handleBlur }">
                <Input
                  :model-value="loginFormData.password"
                  type="password"
                  placeholder="请输入密码"
                  @update:model-value="handleChange"
                  @blur="handleBlur"
                />
              </template>
            </FormItem>

            <FormItem name="rememberMe">
              <template #default="{ handleChange }">
                <Checkbox
                  :model-value="loginFormData.rememberMe"
                  label="记住我"
                  @update:model-value="handleChange"
                />
              </template>
            </FormItem>

            <Button type="submit" class="w-full">
              登录
            </Button>
          </Form>
        </div>
      </CodePreview>
    </section>

    <!-- TanStack Form + Zod 演示 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        TanStack Form + Zod 验证
      </h2>
      <p class="text-muted-foreground">
        使用 @tanstack/vue-form 和 Zod schema 进行验证的注册表单示例。
      </p>

      <CodePreview :code="tanstackFormCode" title="注册表单">
        <div class="max-w-md">
          <TanStackFormDemo />
        </div>
      </CodePreview>
    </section>

    <!-- API 文档 -->
    <section class="space-y-4">
      <h2 class="text-2xl font-semibold text-foreground">
        API 文档
      </h2>

      <div class="space-y-6">
        <!-- Form Props -->
        <div>
          <h3 class="text-lg font-semibold mb-3">
            Form Props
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
                    modelValue
                  </td>
                  <td class="border border-border px-4 py-2">
                    Record&lt;string, any&gt;
                  </td>
                  <td class="border border-border px-4 py-2">
                    {}
                  </td>
                  <td class="border border-border px-4 py-2">
                    表单数据对象
                  </td>
                </tr>
                <tr>
                  <td class="border border-border px-4 py-2 font-mono">
                    initialValues
                  </td>
                  <td class="border border-border px-4 py-2">
                    Record&lt;string, any&gt;
                  </td>
                  <td class="border border-border px-4 py-2">
                    {}
                  </td>
                  <td class="border border-border px-4 py-2">
                    初始值
                  </td>
                </tr>
                <tr>
                  <td class="border border-border px-4 py-2 font-mono">
                    schema
                  </td>
                  <td class="border border-border px-4 py-2">
                    z.ZodSchema&lt;any&gt;
                  </td>
                  <td class="border border-border px-4 py-2">
                    undefined
                  </td>
                  <td class="border border-border px-4 py-2">
                    Zod 验证模式
                  </td>
                </tr>
                <tr>
                  <td class="border border-border px-4 py-2 font-mono">
                    disabled
                  </td>
                  <td class="border border-border px-4 py-2">
                    boolean
                  </td>
                  <td class="border border-border px-4 py-2">
                    false
                  </td>
                  <td class="border border-border px-4 py-2">
                    是否禁用整个表单
                  </td>
                </tr>
                <tr>
                  <td class="border border-border px-4 py-2 font-mono">
                    showErrors
                  </td>
                  <td class="border border-border px-4 py-2">
                    boolean
                  </td>
                  <td class="border border-border px-4 py-2">
                    true
                  </td>
                  <td class="border border-border px-4 py-2">
                    是否显示验证错误
                  </td>
                </tr>
                <tr>
                  <td class="border border-border px-4 py-2 font-mono">
                    validateOnBlur
                  </td>
                  <td class="border border-border px-4 py-2">
                    boolean
                  </td>
                  <td class="border border-border px-4 py-2">
                    true
                  </td>
                  <td class="border border-border px-4 py-2">
                    是否在失焦时验证
                  </td>
                </tr>
                <tr>
                  <td class="border border-border px-4 py-2 font-mono">
                    validateOnChange
                  </td>
                  <td class="border border-border px-4 py-2">
                    boolean
                  </td>
                  <td class="border border-border px-4 py-2">
                    false
                  </td>
                  <td class="border border-border px-4 py-2">
                    是否在输入时验证
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- TanStack Form Props -->
        <div>
          <h3 class="text-lg font-semibold mb-3">
            TanStack Form Props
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
                    defaultValues
                  </td>
                  <td class="border border-border px-4 py-2">
                    Record&lt;string, any&gt;
                  </td>
                  <td class="border border-border px-4 py-2">
                    {}
                  </td>
                  <td class="border border-border px-4 py-2">
                    默认值
                  </td>
                </tr>
                <tr>
                  <td class="border border-border px-4 py-2 font-mono">
                    schema
                  </td>
                  <td class="border border-border px-4 py-2">
                    z.ZodSchema&lt;any&gt;
                  </td>
                  <td class="border border-border px-4 py-2">
                    undefined
                  </td>
                  <td class="border border-border px-4 py-2">
                    Zod 验证模式
                  </td>
                </tr>
                <tr>
                  <td class="border border-border px-4 py-2 font-mono">
                    validateOnSubmit
                  </td>
                  <td class="border border-border px-4 py-2">
                    boolean
                  </td>
                  <td class="border border-border px-4 py-2">
                    true
                  </td>
                  <td class="border border-border px-4 py-2">
                    是否在提交时验证
                  </td>
                </tr>
                <tr>
                  <td class="border border-border px-4 py-2 font-mono">
                    validateOnBlur
                  </td>
                  <td class="border border-border px-4 py-2">
                    boolean
                  </td>
                  <td class="border border-border px-4 py-2">
                    true
                  </td>
                  <td class="border border-border px-4 py-2">
                    是否在失焦时验证
                  </td>
                </tr>
                <tr>
                  <td class="border border-border px-4 py-2 font-mono">
                    validateOnChange
                  </td>
                  <td class="border border-border px-4 py-2">
                    boolean
                  </td>
                  <td class="border border-border px-4 py-2">
                    false
                  </td>
                  <td class="border border-border px-4 py-2">
                    是否在输入时验证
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
