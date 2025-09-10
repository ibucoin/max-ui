<script setup lang="ts">
import { useForm } from '@tanstack/vue-form'
import { z } from 'zod'
import Checkbox from '@/components/ui/checkbox/Checkbox.vue'
import FieldError from '@/components/ui/form/FieldError.vue'
import Input from '@/components/ui/input/Input.vue'
import Label from '@/components/ui/label/Label.vue'
import VerificationCode from '@/components/ui/verification-code/VerificationCode.vue'
import Button from './ui/button/Button.vue'

// 单独的字段schema，用于字段级验证
const usernameSchema = z.string()
  .min(3, '用户名至少需要3个字符')
  .max(20, '用户名最多20个字符')
  .regex(/^\w+$/, '用户名只能包含字母、数字和下划线')

const emailSchema = z.string().email('请输入有效的邮箱地址')

const passwordSchema = z.string()
  .min(8, '密码至少需要8位')

const phoneSchema = z.string()
  .regex(/^1[3-9]\d{9}$/, '请输入有效的手机号')

const verificationCodeSchema = z.string()
  .length(6, '验证码必须是6位数字')
  .regex(/^\d+$/, '验证码只能包含数字')

const agreeSchema = z.boolean().refine(val => val === true, '请同意用户协议')

// 完整的注册表单 Zod schema，包含跨字段验证
const registerSchema = z.object({
  username: usernameSchema,
  email: emailSchema,
  phone: phoneSchema,
  password: passwordSchema,
  confirmPassword: z.string(),
  verificationCode: verificationCodeSchema,
  phoneVerificationCode: verificationCodeSchema,
  agreeTerms: agreeSchema,
}).refine(data => data.password === data.confirmPassword, {
  message: '两次输入的密码不一致',
  path: ['confirmPassword'],
})

const form = useForm({
  defaultValues: {
    username: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    verificationCode: '',
    phoneVerificationCode: '',
    agreeTerms: false,
  },
  onSubmit: async ({ value }) => {
    console.warn('表单提交被触发，值:', value)

    // 使用完整的registerSchema进行验证
    const result = registerSchema.safeParse(value)

    if (!result.success) {
      console.error('表单验证失败:', result.error.issues)
      const firstError = result.error.issues[0]
      alert(`验证失败: ${firstError?.message}`)
      return
    }

    console.warn('验证通过，提交成功:', result.data)
    alert(`注册成功！\n用户名: ${result.data.username}\n邮箱: ${result.data.email}`)
  },
})

// 发送验证码处理函数
async function handleSendVerificationCode(target: string, type: string) {
  console.log(`发送${type}验证码到: ${target}`)

  // 模拟发送验证码的API调用
  try {
    // 这里应该调用实际的API
    await new Promise(resolve => setTimeout(resolve, 1000))
    console.log('验证码发送成功')
    return true
  }
  catch (error) {
    console.error('验证码发送失败:', error)
    return false
  }
}

// 移除了 handleVerifyCode 函数
// 验证码验证现在在表单提交时进行，不需要实时验证
</script>

<template>
  <div class="space-y-6">
    <h3 class="text-lg font-semibold">
      完整注册表单 - Label + Input + FieldError
    </h3>

    <form class="space-y-4" @submit.prevent.stop="form.handleSubmit">
      <!-- 用户名字段 -->
      <form.Field
        name="username"
        :validators="{
          onChange: usernameSchema,
        }"
      >
        <template #default="{ field }">
          <div class="space-y-2">
            <Label for="username" required>
              用户名
            </Label>

            <Input
              id="username"
              :model-value="field.state.value"
              placeholder="请输入用户名"
              @update:model-value="(value) => field.handleChange(String(value))"
              @blur="field.handleBlur"
            />

            <FieldError :error="field.state.meta.errors[0]" />
          </div>
        </template>
      </form.Field>

      <!-- 邮箱字段 -->
      <form.Field
        name="email"
        :validators="{
          onChange: emailSchema,
        }"
      >
        <template #default="{ field }">
          <div class="space-y-2">
            <Label for="email" required>
              邮箱
            </Label>

            <Input
              id="email"
              type="email"
              :model-value="field.state.value"
              placeholder="请输入邮箱"
              @update:model-value="(value) => field.handleChange(String(value))"
              @blur="field.handleBlur"
            />

            <FieldError :error="field.state.meta.errors[0]" />
          </div>
        </template>
      </form.Field>

      <!-- 手机号字段 -->
      <form.Field
        name="phone"
        :validators="{
          onChange: phoneSchema,
        }"
      >
        <template #default="{ field }">
          <div class="space-y-2">
            <Label for="phone" required>
              手机号
            </Label>

            <Input
              id="phone"
              type="tel"
              :model-value="field.state.value"
              placeholder="请输入手机号"
              @update:model-value="(value) => field.handleChange(String(value))"
              @blur="field.handleBlur"
            />

            <FieldError :error="field.state.meta.errors[0]" />
          </div>
        </template>
      </form.Field>

      <!-- 密码字段 -->
      <form.Field
        name="password"
        :validators="{
          onChange: passwordSchema,
        }"
      >
        <template #default="{ field }">
          <div class="space-y-2">
            <Label for="password" required>
              密码
            </Label>

            <Input
              id="password"
              type="password"
              :model-value="field.state.value"
              placeholder="请输入密码"
              @update:model-value="(value) => field.handleChange(String(value))"
              @blur="field.handleBlur"
            />

            <FieldError :error="field.state.meta.errors[0]" />
          </div>
        </template>
      </form.Field>

      <!-- 确认密码字段 -->
      <form.Field
        name="confirmPassword"
        :validators="{
          onChange: ({ value }) => {
            if (!value) return '请确认密码'
            const password = form.getFieldValue('password')
            return value !== password ? '两次输入的密码不一致' : undefined
          },
        }"
      >
        <template #default="{ field }">
          <div class="space-y-2">
            <Label for="confirmPassword" required>
              确认密码
            </Label>

            <Input
              id="confirmPassword"
              type="password"
              :model-value="field.state.value"
              placeholder="请再次输入密码"
              @update:model-value="(value) => field.handleChange(String(value))"
              @blur="field.handleBlur"
            />

            <FieldError :error="field.state.meta.errors[0]" />
          </div>
        </template>
      </form.Field>

      <!-- 邮箱验证码字段 -->
      <form.Field
        name="verificationCode"
        :validators="{
          onChange: verificationCodeSchema,
        }"
      >
        <template #default="{ field }">
          <div class="space-y-2">
            <Label for="verificationCode" required>
              邮箱验证码
            </Label>

            <!-- 使用 form.Subscribe 来获取响应式的邮箱值和验证状态 -->
            <form.Subscribe>
              <template #default="{ values, fieldMeta }">
                <VerificationCode
                  id="verificationCode"
                  :model-value="field.state.value"
                  type="email"
                  :target="values.email"
                  :target-errors="fieldMeta.email?.errors"
                  placeholder="请输入6位验证码"
                  @update:model-value="(value) => field.handleChange(String(value))"
                  @send="handleSendVerificationCode"
                />

                <!-- 调试信息：显示target值和验证状态 -->
                <div class="text-xs text-red-500 mt-1 space-y-1">
                  <div>调试: 邮箱值 = "{{ values.email }}"</div>
                  <div>调试: 邮箱错误 = {{ fieldMeta.email?.errors || '无' }}</div>
                </div>
              </template>
            </form.Subscribe>

            <FieldError :error="field.state.meta.errors[0]" />
          </div>
        </template>
      </form.Field>

      <!-- 手机号验证码字段 -->
      <form.Field
        name="phoneVerificationCode"
        :validators="{
          onChange: verificationCodeSchema,
        }"
      >
        <template #default="{ field }">
          <div class="space-y-2">
            <Label for="phoneVerificationCode" required>
              手机验证码
            </Label>

            <!-- 使用 form.Subscribe 来获取响应式的手机号值和验证状态 -->
            <form.Subscribe>
              <template #default="{ values, fieldMeta }">
                <VerificationCode
                  id="phoneVerificationCode"
                  :model-value="field.state.value"
                  type="sms"
                  :target="values.phone"
                  :target-errors="fieldMeta.phone?.errors"
                  placeholder="请输入6位验证码"
                  @update:model-value="(value) => field.handleChange(String(value))"
                  @send="handleSendVerificationCode"
                />

                <!-- 调试信息：显示target值和验证状态 -->
                <div class="text-xs text-red-500 mt-1 space-y-1">
                  <div>调试: 手机号值 = "{{ values.phone }}"</div>
                  <div>调试: 手机号错误 = {{ fieldMeta.phone?.errors || '无' }}</div>
                </div>
              </template>
            </form.Subscribe>

            <FieldError :error="field.state.meta.errors[0]" />
          </div>
        </template>
      </form.Field>

      <!-- 同意协议字段 -->
      <form.Field
        name="agreeTerms"
        :validators="{
          onChange: agreeSchema,
        }"
      >
        <template #default="{ field }">
          <div class="space-y-2">
            <div class="flex items-center space-x-2">
              <Checkbox
                id="agreeTerms"
                :model-value="field.state.value"
                @update:model-value="field.handleChange"
              />
              <Label for="agreeTerms" required>
                我同意用户协议和隐私政策
              </Label>
            </div>

            <FieldError :error="field.state.meta.errors[0]" />
          </div>
        </template>
      </form.Field>

      <!-- 提交按钮 -->
      <form.Subscribe>
        <template #default="{ canSubmit, isSubmitting }">
          <Button
            type="submit"
            class="w-full mb-2"
          >
            {{ isSubmitting ? '提交中...' : '注册 (Button组件)' }}
          </Button>

          <div class="text-xs text-gray-500 mt-2 p-2 bg-gray-100 rounded">
            <div>调试信息:</div>
            <div>canSubmit: {{ canSubmit }}</div>
            <div>isSubmitting: {{ isSubmitting }}</div>
            <div>用户名: "{{ form.getFieldValue('username') }}"</div>
            <div>邮箱: "{{ form.getFieldValue('email') }}"</div>
            <div>密码: "{{ form.getFieldValue('password') }}"</div>
            <div>确认密码: "{{ form.getFieldValue('confirmPassword') }}"</div>
            <div>同意协议: {{ form.getFieldValue('agreeTerms') }}</div>
          </div>
        </template>
      </form.Subscribe>
    </form>
  </div>
</template>
