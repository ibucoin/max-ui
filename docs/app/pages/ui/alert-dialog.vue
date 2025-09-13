<script setup lang="ts">
import { ref } from 'vue'
import { toast } from 'vue-sonner'
import CodePreview from '@/components/CodePreview.vue'
import Button from '@/components/ui/button/Button.vue'
import AlertDialog from '@/components/ui/alert-dialog/AlertDialog.vue'
import alertDialog from '@/components/ui/alert-dialog'

useHead({
  title: 'Alert Dialog - Max UI',
})

// 演示状态
const basicDialog = ref(false)
const destructiveDialog = ref(false)
const customDialog = ref(false)

// 演示函数
async function showProgrammaticAlert() {
  const result = await alertDialog.alert('保存成功', '您的更改已保存到服务器')
  toast.success('Alert Dialog 已关闭')
}

async function showProgrammaticConfirm() {
  const result = await alertDialog.confirm(
    '确认删除',
    '此操作将永久删除该项目，无法撤销。'
  )
  
  if (result) {
    toast.success('用户确认删除')
  } else {
    toast.info('用户取消删除')
  }
}

async function showProgrammaticDestructive() {
  const result = await alertDialog.confirmDestructive(
    '删除账户',
    '这将永久删除您的账户和所有数据。此操作无法撤销。',
    {
      actionText: '删除账户'
    }
  )
  
  if (result) {
    toast.error('账户已删除')
  } else {
    toast.info('取消删除账户')
  }
}

// 组件方式处理函数
function handleBasicAction() {
  toast.success('基础 Alert Dialog 确认')
  basicDialog.value = false
}

function handleBasicCancel() {
  toast.info('基础 Alert Dialog 取消')
  basicDialog.value = false
}

function handleDestructiveAction() {
  toast.error('执行删除操作')
  destructiveDialog.value = false
}

function handleDestructiveCancel() {
  toast.info('取消删除操作')
  destructiveDialog.value = false
}

async function handleCustomAction() {
  toast.loading('正在处理...', { duration: 1000 })
  // 模拟异步操作
  setTimeout(() => {
    toast.success('自定义操作完成！')
    customDialog.value = false
  }, 1000)
}

function handleCustomCancel() {
  toast.info('取消自定义操作')
  customDialog.value = false
}

// 代码示例
const programmaticCode = `import alertDialog from '@/components/ui/alert-dialog'

// 基础提醒对话框
const result = await alertDialog.alert('保存成功', '您的更改已保存到服务器')

// 确认对话框
const confirmed = await alertDialog.confirm(
  '确认删除',
  '此操作将永久删除该项目，无法撤销。'
)

if (confirmed) {
  // 用户确认操作
} else {
  // 用户取消操作
}`

const destructiveCode = `import alertDialog from '@/components/ui/alert-dialog'

// 危险操作确认对话框
const confirmed = await alertDialog.confirmDestructive(
  '删除账户',
  '这将永久删除您的账户和所有数据。此操作无法撤销。',
  {
    actionText: '删除账户'
  }
)

if (confirmed) {
  // 执行删除操作
}`

const componentCode = `<script setup>
import { ref } from 'vue'
import AlertDialog from '@/components/ui/alert-dialog/AlertDialog.vue'

const dialogOpen = ref(false)

function handleAction() {
  // 处理确认操作
  dialogOpen.value = false
}

function handleCancel() {
  // 处理取消操作
  dialogOpen.value = false
}
<\/script>

<template>
  <AlertDialog
    v-model="dialogOpen"
    title="确认删除"
    description="此操作将永久删除该项目，无法撤销。"
    :on-action="handleAction"
    :on-cancel="handleCancel"
  >
    <template #trigger="{ open }">
      <Button @click="open">打开对话框</Button>
    </template>
  </AlertDialog>
</template>`

const customContentCode = `<AlertDialog
  v-model="customDialog"
  title="自定义内容"
  :on-action="handleCustomAction"
  :on-cancel="handleCustomCancel"
>
  <template #trigger="{ open }">
    <Button @click="open">自定义内容</Button>
  </template>
  
  <!-- 自定义内容区域 -->
  <div class="space-y-4">
    <p class="text-sm text-muted-foreground">
      这是一个包含自定义内容的 Alert Dialog
    </p>
    <div class="bg-muted p-3 rounded-md">
      <p class="text-sm font-medium">注意事项：</p>
      <ul class="text-sm text-muted-foreground mt-1 space-y-1">
        <li>• 此操作可能需要几分钟时间</li>
        <li>• 请确保网络连接稳定</li>
        <li>• 操作完成前请勿关闭页面</li>
      </ul>
    </div>
  </div>
</AlertDialog>`
</script>

<template>
  <div class="max-w-4xl mx-auto p-6 space-y-8">
    <div>
      <h1 class="text-3xl font-bold">
        Alert Dialog 确认对话框
      </h1>
      <p class="text-muted-foreground mt-2">
        用于重要操作的确认对话框组件，遵循 shadcn/ui 设计标准，支持编程式调用和组件式使用。
      </p>
    </div>

    <div class="space-y-8">
      <!-- 编程式调用 -->
      <section class="space-y-4">
        <div>
          <h2 class="text-xl font-semibold">
            编程式调用
          </h2>
          <p class="text-sm text-muted-foreground mt-2">
            使用全局实例方法调用 Alert Dialog，返回 Promise
          </p>
        </div>

        <CodePreview :code="programmaticCode">
          <div class="flex flex-wrap gap-2">
            <Button @click="showProgrammaticAlert">
              基础提醒
            </Button>
            <Button variant="outline" @click="showProgrammaticConfirm">
              确认对话框
            </Button>
          </div>
        </CodePreview>
      </section>

      <!-- 危险操作 -->
      <section class="space-y-4">
        <div>
          <h2 class="text-xl font-semibold">
            危险操作确认
          </h2>
          <p class="text-sm text-muted-foreground mt-2">
            使用 confirmDestructive 方法显示危险操作确认对话框
          </p>
        </div>

        <CodePreview :code="destructiveCode">
          <Button variant="destructive" @click="showProgrammaticDestructive">
            删除账户
          </Button>
        </CodePreview>
      </section>

      <!-- 组件方式 -->
      <section class="space-y-4">
        <div>
          <h2 class="text-xl font-semibold">
            组件方式使用
          </h2>
          <p class="text-sm text-muted-foreground mt-2">
            直接使用 AlertDialog 组件，支持完全自定义
          </p>
        </div>

        <CodePreview :code="componentCode">
          <div class="flex flex-wrap gap-2">
            <!-- 基础 Alert Dialog -->
            <AlertDialog
              v-model="basicDialog"
              title="确认操作"
              description="您确定要执行此操作吗？此操作无法撤销。"
              :on-action="handleBasicAction"
              :on-cancel="handleBasicCancel"
            >
              <template #trigger="{ open }">
                <Button @click="open">基础组件</Button>
              </template>
            </AlertDialog>

            <!-- 危险操作 Alert Dialog -->
            <AlertDialog
              v-model="destructiveDialog"
              title="删除项目"
              description="此操作将永久删除该项目和所有相关数据。"
              variant="destructive"
              action-text="删除"
              :on-action="handleDestructiveAction"
              :on-cancel="handleDestructiveCancel"
            >
              <template #trigger="{ open }">
                <Button variant="destructive" @click="open">删除项目</Button>
              </template>
            </AlertDialog>
          </div>
        </CodePreview>
      </section>

      <!-- 自定义内容 -->
      <section class="space-y-4">
        <div>
          <h2 class="text-xl font-semibold">
            自定义内容
          </h2>
          <p class="text-sm text-muted-foreground mt-2">
            通过默认插槽自定义对话框内容
          </p>
        </div>

        <CodePreview :code="customContentCode">
          <AlertDialog
            v-model="customDialog"
            title="自定义内容"
            :on-action="handleCustomAction"
            :on-cancel="handleCustomCancel"
          >
            <template #trigger="{ open }">
              <Button @click="open">自定义内容</Button>
            </template>
            
            <!-- 自定义内容区域 -->
            <div class="space-y-4">
              <p class="text-sm text-muted-foreground">
                这是一个包含自定义内容的 Alert Dialog
              </p>
              <div class="bg-muted p-3 rounded-md">
                <p class="text-sm font-medium">注意事项：</p>
                <ul class="text-sm text-muted-foreground mt-1 space-y-1">
                  <li>• 此操作可能需要几分钟时间</li>
                  <li>• 请确保网络连接稳定</li>
                  <li>• 操作完成前请勿关闭页面</li>
                </ul>
              </div>
            </div>
          </AlertDialog>
        </CodePreview>
      </section>

      <!-- API 参考 -->
      <section class="space-y-4">
        <div>
          <h2 class="text-xl font-semibold">
            API 参考
          </h2>
          <p class="text-sm text-muted-foreground mt-2">
            Alert Dialog 的编程式 API 和组件 Props
          </p>
        </div>

        <div class="space-y-6">
          <!-- 编程式 API -->
          <div>
            <h3 class="text-lg font-medium mb-3">
              编程式 API
            </h3>
            <div class="bg-gray-50 rounded-lg p-4 space-y-2">
              <div class="font-mono text-sm">
                <span class="text-blue-600">alert</span>(title: string, description?: string, options?: AlertDialogOptions): Promise&lt;boolean&gt;
              </div>
              <div class="font-mono text-sm">
                <span class="text-blue-600">confirm</span>(title: string, description?: string, options?: AlertDialogOptions): Promise&lt;boolean&gt;
              </div>
              <div class="font-mono text-sm">
                <span class="text-red-600">confirmDestructive</span>(title: string, description?: string, options?: AlertDialogOptions): Promise&lt;boolean&gt;
              </div>
            </div>
          </div>

          <!-- 组件 Props -->
          <div>
            <h3 class="text-lg font-medium mb-3">
              组件 Props
            </h3>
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
                    <td class="p-3">对话框是否可见</td>
                  </tr>
                  <tr class="border-b border-border">
                    <td class="p-3 font-mono">title</td>
                    <td class="p-3">string</td>
                    <td class="p-3">''</td>
                    <td class="p-3">对话框标题</td>
                  </tr>
                  <tr class="border-b border-border">
                    <td class="p-3 font-mono">description</td>
                    <td class="p-3">string</td>
                    <td class="p-3">''</td>
                    <td class="p-3">对话框描述</td>
                  </tr>
                  <tr class="border-b border-border">
                    <td class="p-3 font-mono">variant</td>
                    <td class="p-3">'default' | 'destructive'</td>
                    <td class="p-3">'default'</td>
                    <td class="p-3">对话框变体</td>
                  </tr>
                  <tr class="border-b border-border">
                    <td class="p-3 font-mono">actionText</td>
                    <td class="p-3">string</td>
                    <td class="p-3">'确定'</td>
                    <td class="p-3">确认按钮文字</td>
                  </tr>
                  <tr class="border-b border-border">
                    <td class="p-3 font-mono">cancelText</td>
                    <td class="p-3">string</td>
                    <td class="p-3">'取消'</td>
                    <td class="p-3">取消按钮文字</td>
                  </tr>
                  <tr class="border-b border-border">
                    <td class="p-3 font-mono">showCancel</td>
                    <td class="p-3">boolean</td>
                    <td class="p-3">true</td>
                    <td class="p-3">是否显示取消按钮</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>
