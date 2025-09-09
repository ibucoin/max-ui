<script setup lang="ts">
import { toast } from 'vue-sonner'
import CodePreview from '@/components/CodePreview.vue'
import Button from '@/components/ui/button/Button.vue'
import MessageBox from '@/components/ui/message-box'

useHead({
  title: 'MessageBox - Max UI',
})

// 演示函数
async function showAlert() {
  try {
    await MessageBox.alert('这是一个消息提示', '提示')
    toast.success('用户点击了确定')
  }
  catch (err) {
    toast.info('用户取消了操作')
  }
}

async function showConfirm() {
  try {
    await MessageBox.confirm('确定要删除这条记录吗？此操作不可撤销。', '确认删除')
    toast.success('删除成功！记录已被删除')
    // 执行删除操作
  }
  catch (err) {
    toast.info('已取消删除操作')
  }
}

async function showSuccess() {
  await MessageBox.success('操作成功完成！', '成功')
  toast.success('Success MessageBox 演示完成')
}

async function showWarning() {
  await MessageBox.warning('请注意：此操作可能有风险', '警告')
  toast.warning('Warning MessageBox 演示完成')
}

async function showError() {
  await MessageBox.error('操作失败，请稍后重试', '错误')
  toast.error('Error MessageBox 演示完成')
}

async function showInfo() {
  await MessageBox.info('这是一条信息提示', '信息')
  toast.info('Info MessageBox 演示完成')
}

async function showCustom() {
  try {
    await MessageBox.confirm('是否要保存当前更改？', '保存确认', {
      messageType: 'info',
      confirmButtonText: '保存',
      cancelButtonText: '不保存',
      beforeClose: (action, done) => {
        if (action === 'confirm') {
          toast.loading('正在保存...', { duration: 1000 })
          // 模拟保存过程
          setTimeout(() => {
            toast.success('保存完成！')
            done()
          }, 1000)
        }
        else {
          done()
        }
      },
    })
  }
  catch (err) {
    toast.info('用户选择不保存')
  }
}

// 代码示例
const alertCode = `// 基础消息提示 - 最简洁的写法
import MessageBox from '@/components/ui/message-box'

await MessageBox.alert('这是一个消息提示', '提示')`

const confirmCode = `// 确认对话框 - 最简洁的写法
import MessageBox from '@/components/ui/message-box'

try {
  await MessageBox.confirm('确定要删除这条记录吗？', '确认删除')
  // 用户确认删除，执行删除操作
  console.log('删除成功')
} catch (err) {
  // 用户取消删除
  console.log('已取消')
}`

const typesCode = `// 不同类型的消息 - 超级简洁
import MessageBox from '@/components/ui/message-box'

// 成功消息
await MessageBox.success('操作成功完成！')

// 警告消息  
await MessageBox.warning('请注意：此操作可能有风险')

// 错误消息
await MessageBox.error('操作失败，请稍后重试')

// 信息消息
await MessageBox.info('这是一条信息提示')`

const advancedOptionsCode = `// 高级选项
import MessageBox from '@/components/ui/message-box'

try {
  await MessageBox.confirm('是否要保存当前更改？', '保存确认', {
    messageType: 'info',
    confirmButtonText: '保存',
    cancelButtonText: '不保存',
    beforeClose: (action, done) => {
      if (action === 'confirm') {
        // 模拟异步保存
        setTimeout(() => {
          console.log('保存完成！')
          done()
        }, 1000)
      } else {
        done()
      }
    }
  })
} catch (err) {
  console.log('用户选择不保存')
}`
</script>

<template>
  <div class="max-w-4xl mx-auto p-6 space-y-8">
    <div>
      <h1 class="text-3xl font-bold">
        MessageBox 消息弹框
      </h1>
      <p class="text-muted-foreground mt-2">
        模拟系统的消息提示框而实现的一套模态对话框组件，用于消息提示、确认消息和提交内容。
      </p>
    </div>

    <div class="space-y-8">
      <!-- 基础消息提示 -->
      <section class="space-y-4">
        <div>
          <h2 class="text-xl font-semibold">
            基础消息提示
          </h2>
          <p class="text-sm text-muted-foreground mt-2">
            使用 alert 方法显示消息提示对话框
          </p>
        </div>

        <CodePreview :code="alertCode">
          <Button @click="showAlert">
            显示消息
          </Button>
        </CodePreview>
      </section>

      <!-- 确认对话框 -->
      <section class="space-y-4">
        <div>
          <h2 class="text-xl font-semibold">
            确认对话框
          </h2>
          <p class="text-sm text-muted-foreground mt-2">
            使用 confirm 方法显示确认对话框
          </p>
        </div>

        <CodePreview :code="confirmCode">
          <Button variant="destructive" @click="showConfirm">
            删除记录
          </Button>
        </CodePreview>
      </section>

      <!-- 不同类型 -->
      <section class="space-y-4">
        <div>
          <h2 class="text-xl font-semibold">
            不同类型
          </h2>
          <p class="text-sm text-muted-foreground mt-2">
            支持不同类型的消息提示，每种类型都有对应的图标和颜色
          </p>
        </div>

        <CodePreview :code="typesCode">
          <div class="flex flex-wrap gap-2">
            <Button @click="showSuccess">
              成功消息
            </Button>
            <Button variant="secondary" @click="showWarning">
              警告消息
            </Button>
            <Button variant="destructive" @click="showError">
              错误消息
            </Button>
            <Button variant="outline" @click="showInfo">
              信息消息
            </Button>
          </div>
        </CodePreview>
      </section>

      <!-- 高级选项 -->
      <section class="space-y-4">
        <div>
          <h2 class="text-xl font-semibold">
            高级选项
          </h2>
          <p class="text-sm text-muted-foreground mt-2">
            支持自定义按钮文字、消息类型、beforeClose 钩子等
          </p>
        </div>

        <CodePreview :code="advancedOptionsCode">
          <Button @click="showCustom">
            高级保存对话框
          </Button>
        </CodePreview>
      </section>

      <!-- API 说明 -->
      <section class="space-y-4">
        <div>
          <h2 class="text-xl font-semibold">
            API 说明
          </h2>
          <p class="text-sm text-muted-foreground mt-2">
            MessageBox 提供了简洁的 API 接口
          </p>
        </div>

        <div class="space-y-6">
          <!-- 主要方法 -->
          <div>
            <h3 class="text-lg font-medium mb-3">
              主要方法
            </h3>
            <div class="bg-gray-50 rounded-lg p-4 space-y-2">
              <div class="font-mono text-sm">
                <span class="text-blue-600">alert</span>(message: string, title?: string, options?: MessageBoxOptions): Promise&lt;void&gt;
              </div>
              <div class="font-mono text-sm">
                <span class="text-blue-600">confirm</span>(message: string, title?: string, options?: MessageBoxOptions): Promise&lt;void&gt;
              </div>
            </div>
          </div>

          <!-- 便捷方法 -->
          <div>
            <h3 class="text-lg font-medium mb-3">
              便捷方法
            </h3>
            <div class="bg-gray-50 rounded-lg p-4 space-y-2">
              <div class="font-mono text-sm">
                <span class="text-green-600">success</span>(message: string, title?: string, options?: MessageBoxOptions): Promise&lt;void&gt;
              </div>
              <div class="font-mono text-sm">
                <span class="text-yellow-600">warning</span>(message: string, title?: string, options?: MessageBoxOptions): Promise&lt;void&gt;
              </div>
              <div class="font-mono text-sm">
                <span class="text-red-600">error</span>(message: string, title?: string, options?: MessageBoxOptions): Promise&lt;void&gt;
              </div>
              <div class="font-mono text-sm">
                <span class="text-blue-600">info</span>(message: string, title?: string, options?: MessageBoxOptions): Promise&lt;void&gt;
              </div>
            </div>
          </div>

          <!-- 选项参数 -->
          <div>
            <h3 class="text-lg font-medium mb-3">
              MessageBoxOptions
            </h3>
            <div class="overflow-x-auto">
              <table class="w-full border border-border rounded-lg">
                <thead>
                  <tr class="border-b border-border bg-muted/50">
                    <th class="text-left p-3 font-medium">
                      参数
                    </th>
                    <th class="text-left p-3 font-medium">
                      类型
                    </th>
                    <th class="text-left p-3 font-medium">
                      默认值
                    </th>
                    <th class="text-left p-3 font-medium">
                      说明
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="border-b border-border">
                    <td class="p-3 font-mono">
                      title
                    </td>
                    <td class="p-3">
                      string
                    </td>
                    <td class="p-3">
                      '提示'
                    </td>
                    <td class="p-3">
                      对话框标题
                    </td>
                  </tr>
                  <tr class="border-b border-border">
                    <td class="p-3 font-mono">
                      messageType
                    </td>
                    <td class="p-3">
                      'info' | 'success' | 'warning' | 'error'
                    </td>
                    <td class="p-3">
                      'info'
                    </td>
                    <td class="p-3">
                      消息类型
                    </td>
                  </tr>
                  <tr class="border-b border-border">
                    <td class="p-3 font-mono">
                      confirmButtonText
                    </td>
                    <td class="p-3">
                      string
                    </td>
                    <td class="p-3">
                      '确定'
                    </td>
                    <td class="p-3">
                      确认按钮文字
                    </td>
                  </tr>
                  <tr class="border-b border-border">
                    <td class="p-3 font-mono">
                      cancelButtonText
                    </td>
                    <td class="p-3">
                      string
                    </td>
                    <td class="p-3">
                      '取消'
                    </td>
                    <td class="p-3">
                      取消按钮文字
                    </td>
                  </tr>
                  <tr class="border-b border-border">
                    <td class="p-3 font-mono">
                      showCancelButton
                    </td>
                    <td class="p-3">
                      boolean
                    </td>
                    <td class="p-3">
                      根据类型自动设置
                    </td>
                    <td class="p-3">
                      是否显示取消按钮
                    </td>
                  </tr>
                  <tr class="border-b border-border">
                    <td class="p-3 font-mono">
                      beforeClose
                    </td>
                    <td class="p-3">
                      (action: string, done: () => void) => void
                    </td>
                    <td class="p-3">
                      -
                    </td>
                    <td class="p-3">
                      关闭前的回调函数
                    </td>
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
