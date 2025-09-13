<script setup lang="ts">
import { ref } from 'vue'
import CodePreview from '@/components/CodePreview.vue'
import Button from '@/components/ui/button/Button.vue'
import Dialog from '@/components/ui/dialog/Dialog.vue'
import DialogFooter from '@/components/ui/dialog/DialogFooter.vue'
import DialogHeader from '@/components/ui/dialog/DialogHeader.vue'
import { useAutoChain } from '@/components/ui/dialog/useAutoChain'
import Input from '@/components/ui/input/Input.vue'
import Label from '@/components/ui/label/Label.vue'

definePageMeta({
  layout: 'demo'
})

useHead({
  title: 'Dialog - Max UI',
})

// 控制不同对话框的状态
const basicDialog = ref(false)
const customDialog = ref(false)
const confirmDialog = ref(false)
const formDialog = ref(false)
const scrollDialog = ref(false)
const asyncFormDialog = ref(false)
const sizeSmDialog = ref(false)
const sizeMdDialog = ref(false)
const sizeLgDialog = ref(false)
const sizeXlDialog = ref(false)
const sizeFullDialog = ref(false)
const sizeFullscreenDialog = ref(false)
const imageDialog = ref(false)

// 连续对话框状态
const sequentialDialog1 = ref(false)
const sequentialDialog2 = ref(false)
const sequentialDialog3 = ref(false)

// 表单数据
const formData = ref({
  name: 'John Doe',
  email: 'john@example.com',
})

// 异步表单状态
const asyncFormData = ref({
  name: '',
  email: '',
  message: '',
})
const isSubmitting = ref(false)

function handleSave() {
  // 保存数据逻辑
  formDialog.value = false
}

function handleConfirm() {
  // 执行确认操作
  confirmDialog.value = false
}

// 模拟异步表单提交
async function handleAsyncSubmit() {
  isSubmitting.value = true
  try {
    // 模拟 API 调用
    await new Promise(resolve => setTimeout(resolve, 2000))
    // 提交成功处理
    asyncFormDialog.value = false
    // 重置表单
    asyncFormData.value = { name: '', email: '', message: '' }
  }
  catch (error) {
    console.error('提交失败:', error)
  }
  finally {
    isSubmitting.value = false
  }
}

// 超简单用法：从 dialog 文件夹导入，一行代码搞定
const startAutoChain = useAutoChain(
  sequentialDialog1, // 登录框
  sequentialDialog2, // Banner框
  sequentialDialog3, // 广告框
)

// 代码示例
const basicDialogCode = `<script setup>
import { ref } from 'vue'
import Dialog from '@/components/ui/dialog/Dialog.vue'
import Button from '@/components/ui/button/Button.vue'

const open = ref(false)
<\/script>

<template>
  <Dialog 
    v-model="open"
    title="基础对话框"
    description="这是一个基础的对话框示例"
    size="md"
  >
    <template #trigger="{ open }">
      <Button variant="outline" @click="open">打开基础对话框</Button>
    </template>
    
    <p class="text-sm">对话框的主要内容区域</p>
    
    <template #footer>
      <Button variant="secondary" @click="open = false">取消</Button>
      <Button @click="open = false">确定</Button>
    </template>
  </Dialog>
</template>`

const customHeaderCode = `<template>
  <Dialog v-model="customDialog" size="lg">
    <template #trigger="{ open }">
      <Button variant="outline" @click="open">自定义头部</Button>
    </template>
    
    <template #header>
      <DialogHeader>
        <div class="flex items-center space-x-2">
          <div class="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
            <svg class="w-4 h-4 text-primary-foreground" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <h3 class="text-lg font-semibold">操作成功</h3>
            <p class="text-sm text-muted-foreground">你的操作已经成功完成</p>
          </div>
        </div>
      </DialogHeader>
    </template>
    
    <div class="space-y-4">
      <p>自定义头部布局的对话框</p>
    </div>
  </Dialog>
</template>`

const asyncFormCode = `<script setup>
import { ref } from 'vue'

const formData = ref({ name: '', email: '', message: '' })
const isSubmitting = ref(false)

async function handleSubmit() {
  isSubmitting.value = true
  try {
    // 模拟 API 调用
    await fetch('/api/submit', {
      method: 'POST',
      body: JSON.stringify(formData.value)
    })
    // 提交成功后关闭对话框
    open.value = false
  } catch (error) {
    // 处理错误
  } finally {
    isSubmitting.value = false
  }
}

// 连续对话框演示
function startSequentialDialogs() {
  sequentialDialog1.value = true
}

function onDialog1Close() {
  sequentialDialog1.value = false
  // 延迟一点显示第二个对话框，用户体验更好
  setTimeout(() => {
    sequentialDialog2.value = true
  }, 200)
}

function onDialog2Close() {
  sequentialDialog2.value = false
  setTimeout(() => {
    sequentialDialog3.value = true
  }, 200)
}

function onDialog3Close() {
  sequentialDialog3.value = false
}
<\/script>

<template>
  <Dialog v-model="open" title="异步表单提交">
    <form @submit.prevent="handleSubmit" class="space-y-4">
      <Input v-model="formData.name" placeholder="姓名" />
      <Input v-model="formData.email" placeholder="邮箱" />
      <textarea v-model="formData.message" placeholder="留言" class="w-full p-2 border rounded" />
    </form>
    
    <template #footer>
      <Button variant="secondary" :disabled="isSubmitting">取消</Button>
      <Button @click="handleSubmit" :disabled="isSubmitting">
        {{ isSubmitting ? '提交中...' : '提交' }}
      </Button>
    </template>
  </Dialog>
</template>`
// 代码示例
const confirmDialogCode = `<Dialog v-model="confirmDialog" title="确认删除">
  <template #trigger="{ open }">
    <Button variant="destructive" @click="open">删除用户</Button>
  </template>
  <p class="text-sm">
    确定要删除用户 "张三" 吗？此操作无法撤销。
  </p>
  <template #footer>
    <Button variant="secondary" @click="confirmDialog = false">取消</Button>
    <Button variant="destructive" @click="handleConfirm">确认删除</Button>
  </template>
</Dialog>`

const formDialogCode = `<Dialog v-model="formDialog" title="编辑用户信息">
  <template #trigger="{ open }">
    <Button @click="open">编辑信息</Button>
  </template>
  <form class="space-y-4">
    <div class="space-y-2">
      <Label for="name">姓名</Label>
      <Input id="name" v-model="formData.name" placeholder="请输入姓名" />
    </div>
    <div class="space-y-2">
      <Label for="email">邮箱</Label>
      <Input id="email" v-model="formData.email" type="email" placeholder="请输入邮箱" />
    </div>
  </form>
  <template #footer>
    <Button variant="secondary" @click="formDialog = false">取消</Button>
    <Button @click="handleSave">保存</Button>
  </template>
</Dialog>`

const scrollDialogCode = `<Dialog v-model="scrollDialog" title="服务条款">
  <template #trigger="{ open }">
    <Button @click="open">查看服务条款</Button>
  </template>
  <div class="max-h-96 overflow-y-auto space-y-4">
    <div>
      <h3 class="font-semibold mb-2">1. 服务说明</h3>
      <p class="text-sm text-muted-foreground">我们提供的服务包括...</p>
    </div>
    <!-- 更多内容 -->
  </div>
  <template #footer>
    <Button variant="secondary" @click="scrollDialog = false">拒绝</Button>
    <Button @click="scrollDialog = false">接受条款</Button>
  </template>
</Dialog>`

const sizesCode = `<!-- 不同尺寸 -->
<Dialog v-model="sizeSmDialog" size="sm" title="小尺寸">
  <template #trigger="{ open }">
    <Button @click="open">小尺寸 (sm)</Button>
  </template>
  <p class="text-sm">这是一个小尺寸的对话框</p>
</Dialog>

<Dialog v-model="sizeMdDialog" size="md" title="中等尺寸">
  <template #trigger="{ open }">
    <Button @click="open">中等尺寸 (md)</Button>
  </template>
  <p class="text-sm">这是一个中等尺寸的对话框</p>
</Dialog>`

const fullscreenCode = `<Dialog v-model="sizeFullscreenDialog" size="fullscreen" title="全屏视图">
  <template #trigger="{ open }">
    <Button @click="open">全屏对话框</Button>
  </template>
  <div class="space-y-6">
    <div>
      <h3 class="text-lg font-semibold">欢迎使用全屏模式</h3>
      <p class="text-sm text-muted-foreground mt-2">
        这是一个完全覆盖页面的对话框。
      </p>
    </div>
  </div>
  <template #footer>
    <Button @click="sizeFullscreenDialog = false">关闭</Button>
  </template>
</Dialog>`

const autoChainCode = `<script setup>
import { ref } from 'vue'
import Dialog from '@/components/ui/dialog/Dialog.vue'
import { useAutoChain } from '@/components/ui/dialog/useAutoChain'

// 对话框状态
const loginDialog = ref(false)
const bannerDialog = ref(false) 
const adDialog = ref(false)

// 🚀 超简单：一行代码搞定！
const startAutoChain = useAutoChain(
  loginDialog,  // 登录框
  bannerDialog, // Banner框  
  adDialog      // 广告框
)
<\/script>

<template>
  <!-- 只需要一个按钮，后续全自动 -->
  <Button @click="startAutoChain">开始首页弹窗流程</Button>
  
  <!-- 登录框 - 关闭后自动弹出Banner -->
  <Dialog v-model="loginDialog" title="用户登录">
    <div class="space-y-4">
      <Input placeholder="用户名" />
      <Input type="password" placeholder="密码" />
    </div>
    <template #footer>
      <Button @click="loginDialog = false">登录</Button>
    </template>
  </Dialog>
  
  <!-- Banner框 - 关闭后自动弹出广告 -->
  <Dialog v-model="bannerDialog" title="欢迎回来">
    <p>查看最新功能和优惠活动</p>
    <template #footer>
      <Button @click="bannerDialog = false">我知道了</Button>
    </template>
  </Dialog>
  
  <!-- 广告框 - 最后一个 -->
  <Dialog v-model="adDialog" title="特惠活动">
    <p>限时8折优惠，不要错过！</p>
    <template #footer>
      <Button @click="adDialog = false">立即查看</Button>
    </template>
  </Dialog>
</template>`

const imageDialogCode = `<!-- 背景图片弹窗 - 使用 custom 属性 -->
<script setup>
const imageDialog = ref(false)
<\/script>

<template>
  <Dialog 
    v-model="imageDialog" 
    custom
    size="md"
  >
    <template #trigger="{ open }">
      <Button @click="open">背景图片弹窗</Button>
    </template>
    
    <!-- 方式1: 完全自定义背景，右上角关闭 -->
    <div class="relative w-full h-80 bg-gradient-to-br from-purple-400 via-pink-500 to-red-500 rounded-lg overflow-hidden">
      <!-- 替换为真实图片: style="background-image: url('/your-image.jpg')" -->
      <div class="absolute inset-0 bg-cover bg-center"></div>
      
      <!-- 内容区域 -->
      <div class="relative z-10 p-6 h-full flex flex-col justify-center text-white text-center">
        <h3 class="text-xl font-bold mb-2">自定义标题</h3>
        <p class="text-sm opacity-90">自定义内容</p>
      </div>
      
      <!-- 关闭按钮 - 右上角 -->
      <button 
        @click="close"
        class="absolute top-4 right-4 w-8 h-8 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-colors"
      >
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
    
    <!-- 方式2: 底部按钮布局（注释上面的div，使用这个） -->
    <!-- 
    <div class="relative w-full bg-white rounded-lg overflow-hidden shadow-xl">
      <div class="h-64 bg-gradient-to-r from-blue-400 to-purple-500 bg-cover bg-center relative">
        <div class="absolute inset-0 bg-black/20 flex items-center justify-center">
          <div class="text-center text-white">
            <h3 class="text-2xl font-bold mb-2">标题</h3>
            <p class="text-lg">副标题</p>
          </div>
        </div>
      </div>
      <div class="p-4 bg-white">
        <Button @click="close" class="w-full" variant="outline">
          关闭
        </Button>
      </div>
    </div>
    -->
  </Dialog>
</template>

<!-- 样式定制说明 -->
<!-- 
✨ 使用 custom 属性，Dialog 自动移除所有默认样式
1. 背景颜色: 修改 bg-gradient-to-br from-purple-400 via-pink-500 to-red-500
2. 背景图片: 添加 style="background-image: url('/path/to/image.jpg')"
3. 关闭按钮位置: 修改 absolute 的定位类，如 top-4 right-4 改为 bottom-4 left-4
4. 关闭按钮样式: 修改 bg-white/20 等颜色类
5. 关闭事件: 使用插槽提供的 close 函数
-->`
</script>

<template>
  <div class="container mx-auto p-6 space-y-8">
    <div class="space-y-2">
      <h1 class="text-3xl font-bold">
        Dialog 对话框组件
      </h1>
      <p class="text-muted-foreground">
        展示不同类型和使用方式的对话框组件
      </p>
    </div>

    <div class="space-y-8">
      <!-- 基础对话框 -->
      <section class="space-y-4">
        <div>
          <h2 class="text-xl font-semibold">
            基础对话框
          </h2>
          <p class="text-sm text-muted-foreground mt-2">
            使用 title 和 description props 的简单对话框
          </p>
        </div>

        <CodePreview :code="basicDialogCode">
          <Dialog
            v-model="basicDialog"
            title="基础对话框"
            description="这是一个基础的对话框示例，展示基本的标题和描述文本。"
            size="md"
          >
            <template #trigger="{ open }">
              <Button variant="outline" @click="open">
                打开基础对话框
              </Button>
            </template>

            <p class="text-sm">
              这里是对话框的主要内容区域。你可以在这里放置任何内容，比如表单、文本、图片等。
            </p>

            <template #footer>
              <Button variant="secondary" @click="basicDialog = false">
                取消
              </Button>
              <Button @click="basicDialog = false">
                确定
              </Button>
            </template>
          </Dialog>
        </CodePreview>
      </section>

      <!-- 自定义头部对话框 -->
      <section class="space-y-4">
        <div>
          <h2 class="text-xl font-semibold">
            自定义头部对话框
          </h2>
          <p class="text-sm text-muted-foreground mt-2">
            使用 DialogHeader 组件自定义头部布局
          </p>
        </div>

        <CodePreview :code="customHeaderCode">
          <Dialog v-model="customDialog" size="lg">
            <template #trigger="{ open }">
              <Button variant="outline" @click="open">
                打开自定义头部对话框
              </Button>
            </template>

            <template #header>
              <DialogHeader>
                <div class="flex items-center space-x-2">
                  <div class="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                    <svg class="w-4 h-4 text-primary-foreground" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 class="text-lg font-semibold">
                      操作成功
                    </h3>
                    <p class="text-sm text-muted-foreground">
                      你的操作已经成功完成
                    </p>
                  </div>
                </div>
              </DialogHeader>
            </template>

            <div class="space-y-4">
              <p>这是一个带有自定义头部的对话框，头部包含了图标和更复杂的布局。</p>
              <div class="bg-green-50 border border-green-200 rounded-md p-3">
                <p class="text-sm text-green-700">
                  ✓ 数据已保存<br>
                  ✓ 邮件通知已发送<br>
                  ✓ 缓存已更新
                </p>
              </div>
            </div>

            <template #footer>
              <DialogFooter justify="center">
                <Button @click="customDialog = false">
                  好的
                </Button>
              </DialogFooter>
            </template>
          </Dialog>
        </CodePreview>
      </section>

      <!-- 确认对话框 -->
      <section class="space-y-4">
        <div>
          <h2 class="text-xl font-semibold">
            确认对话框
          </h2>
          <p class="text-sm text-muted-foreground mt-2">
            危险操作的确认对话框，使用 destructive 变体
          </p>
        </div>

        <CodePreview :code="confirmDialogCode">
          <Dialog
            v-model="confirmDialog"
            title="确认删除"
            description="此操作不可撤销。确定要删除这个项目吗？"
            variant="destructive"
            size="sm"
            :close-on-overlay-click="false"
          >
            <template #trigger="{ open }">
              <Button variant="destructive" @click="open">
                删除项目
              </Button>
            </template>

            <div class="bg-red-50 border border-red-200 rounded-md p-3">
              <p class="text-sm text-red-700">
                ⚠️ 删除后将无法恢复，请谨慎操作。
              </p>
            </div>

            <template #footer>
              <Button variant="secondary" @click="confirmDialog = false">
                取消
              </Button>
              <Button variant="destructive" @click="handleConfirm">
                确认删除
              </Button>
            </template>
          </Dialog>
        </CodePreview>
      </section>

      <!-- 表单对话框 -->
      <section class="space-y-4">
        <div>
          <h2 class="text-xl font-semibold">
            表单对话框
          </h2>
          <p class="text-sm text-muted-foreground mt-2">
            包含表单的对话框，展示实际的交互场景
          </p>
        </div>

        <CodePreview :code="formDialogCode">
          <Dialog
            v-model="formDialog"
            title="编辑用户信息"
            description="修改用户的基本信息"
            size="md"
          >
            <template #trigger="{ open }">
              <Button @click="open">
                编辑用户
              </Button>
            </template>

            <form class="space-y-4" @submit.prevent="handleSave">
              <div class="space-y-2">
                <Label for="name">姓名</Label>
                <Input
                  id="name"
                  v-model="formData.name"
                  placeholder="请输入姓名"
                />
              </div>

              <div class="space-y-2">
                <Label for="email">邮箱</Label>
                <Input
                  id="email"
                  v-model="formData.email"
                  type="email"
                  placeholder="请输入邮箱"
                />
              </div>
            </form>

            <template #footer>
              <Button variant="secondary" @click="formDialog = false">
                取消
              </Button>
              <Button @click="handleSave">
                保存更改
              </Button>
            </template>
          </Dialog>
        </CodePreview>
      </section>

      <!-- 滚动内容对话框 -->
      <section class="space-y-4">
        <div>
          <h2 class="text-xl font-semibold">
            滚动内容对话框
          </h2>
          <p class="text-sm text-muted-foreground mt-2">
            当内容较多时，对话框内容区域会自动滚动
          </p>
        </div>

        <CodePreview :code="scrollDialogCode">
          <Dialog
            v-model="scrollDialog"
            title="服务条款和隐私政策"
            description="请仔细阅读以下条款和政策"
            size="lg"
          >
            <template #trigger="{ open }">
              <Button variant="outline" @click="open">
                查看滚动内容对话框
              </Button>
            </template>

            <div class="max-h-96 overflow-y-auto space-y-4 pr-2">
              <div>
                <h3 class="font-semibold mb-2">
                  服务条款
                </h3>
                <p class="text-sm text-muted-foreground">
                  1. 本服务条款（以下简称"条款"）规定了您对我们服务的使用。通过访问或使用我们的服务，您同意受这些条款的约束。
                </p>
                <p class="text-sm text-muted-foreground mt-2">
                  2. 我们保留随时修改这些条款的权利。任何修改都将在发布后立即生效。继续使用服务即表示您接受修改后的条款。
                </p>
                <p class="text-sm text-muted-foreground mt-2">
                  3. 您必须年满 18 岁才能使用我们的服务。如果您未满 18 岁，您需要在父母或监护人的监督下使用服务。
                </p>
              </div>

              <div>
                <h3 class="font-semibold mb-2">
                  隐私政策
                </h3>
                <p class="text-sm text-muted-foreground">
                  我们重视您的隐私，并致力于保护您的个人信息。本隐私政策解释了我们如何收集、使用和保护您的信息。
                </p>
                <p class="text-sm text-muted-foreground mt-2">
                  我们可能会收集以下类型的信息：个人身份信息（如姓名、电子邮件地址）、使用数据（如页面访问、功能使用）、设备信息（如浏览器类型、操作系统）。
                </p>
                <p class="text-sm text-muted-foreground mt-2">
                  我们使用收集的信息来：提供和改进我们的服务、与您沟通、分析使用模式、确保服务安全。
                </p>
              </div>

              <div>
                <h3 class="font-semibold mb-2">
                  数据安全
                </h3>
                <p class="text-sm text-muted-foreground">
                  我们采取合理的安全措施来保护您的个人信息免受未经授权的访问、使用、修改或披露。但是，请注意没有任何安全措施是完全无懈可击的。
                </p>
                <p class="text-sm text-muted-foreground mt-2">
                  我们会定期审查我们的安全实践，并根据需要进行更新，以确保您的信息得到最佳保护。
                </p>
              </div>
            </div>

            <template #footer>
              <Button variant="secondary" @click="scrollDialog = false">
                拒绝
              </Button>
              <Button @click="scrollDialog = false">
                接受条款
              </Button>
            </template>
          </Dialog>
        </CodePreview>
      </section>

      <!-- 异步表单提交对话框 -->
      <section class="space-y-4">
        <div>
          <h2 class="text-xl font-semibold">
            异步表单提交
          </h2>
          <p class="text-sm text-muted-foreground mt-2">
            展示表单提交时的加载状态和错误处理
          </p>
        </div>

        <CodePreview :code="asyncFormCode">
          <Dialog
            v-model="asyncFormDialog"
            title="联系我们"
            description="请填写以下信息，我们会尽快回复您"
            size="md"
            :persistent="isSubmitting"
          >
            <template #trigger="{ open }">
              <Button @click="open">
                打开异步表单
              </Button>
            </template>

            <form class="space-y-4" @submit.prevent="handleAsyncSubmit">
              <div class="space-y-2">
                <Label for="async-name">姓名 *</Label>
                <Input
                  id="async-name"
                  v-model="asyncFormData.name"
                  placeholder="请输入您的姓名"
                  :disabled="isSubmitting"
                  required
                />
              </div>

              <div class="space-y-2">
                <Label for="async-email">邮箱 *</Label>
                <Input
                  id="async-email"
                  v-model="asyncFormData.email"
                  type="email"
                  placeholder="请输入您的邮箱"
                  :disabled="isSubmitting"
                  required
                />
              </div>

              <div class="space-y-2">
                <Label for="async-message">留言 *</Label>
                <textarea
                  id="async-message"
                  v-model="asyncFormData.message"
                  placeholder="请输入您的留言内容"
                  class="w-full min-h-24 px-3 py-2 text-sm border border-border rounded-md bg-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  :disabled="isSubmitting"
                  required
                />
              </div>
            </form>

            <template #footer>
              <Button
                variant="secondary"
                :disabled="isSubmitting"
                @click="asyncFormDialog = false"
              >
                取消
              </Button>
              <Button
                :disabled="isSubmitting || !asyncFormData.name || !asyncFormData.email || !asyncFormData.message"
                @click="handleAsyncSubmit"
              >
                <div v-if="isSubmitting" class="flex items-center space-x-2">
                  <div class="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                  <span>提交中...</span>
                </div>
                <span v-else>提交</span>
              </Button>
            </template>
          </Dialog>
        </CodePreview>
      </section>

      <!-- 尺寸演示 -->
      <section class="space-y-4">
        <div>
          <h2 class="text-xl font-semibold">
            不同尺寸
          </h2>
          <p class="text-sm text-muted-foreground mt-2">
            展示不同尺寸的对话框
          </p>
        </div>

        <CodePreview :code="sizesCode">
          <div class="flex flex-wrap gap-2">
            <Dialog
              v-model="sizeSmDialog"
              title="小对话框"
              description="这是一个小尺寸的对话框"
              size="sm"
            >
              <template #trigger="{ open }">
                <Button variant="outline" size="sm" @click="open">
                  小 (SM)
                </Button>
              </template>
              <p class="text-sm">
                小尺寸对话框内容，最大宽度为 384px (24rem)。
              </p>
            </Dialog>

            <Dialog
              v-model="sizeMdDialog"
              title="中对话框"
              description="这是一个中等尺寸的对话框"
              size="md"
            >
              <template #trigger="{ open }">
                <Button variant="outline" @click="open">
                  中 (MD)
                </Button>
              </template>
              <p class="text-sm">
                中等尺寸对话框内容，最大宽度为 448px (28rem)。
              </p>
            </Dialog>

            <Dialog
              v-model="sizeLgDialog"
              title="大对话框"
              description="这是一个大尺寸的对话框"
              size="lg"
            >
              <template #trigger="{ open }">
                <Button variant="outline" size="lg" @click="open">
                  大 (LG)
                </Button>
              </template>
              <p class="text-sm">
                大尺寸对话框内容，最大宽度为 512px (32rem)。
              </p>
            </Dialog>

            <Dialog
              v-model="sizeXlDialog"
              title="超大对话框"
              description="这是一个超大尺寸的对话框"
              size="xl"
            >
              <template #trigger="{ open }">
                <Button variant="outline" @click="open">
                  超大 (XL)
                </Button>
              </template>
              <p class="text-sm">
                超大尺寸对话框内容，最大宽度为 576px (36rem)。
              </p>
            </Dialog>

            <Dialog
              v-model="sizeFullDialog"
              title="大尺寸对话框"
              description="这是一个大尺寸的对话框，占视窗95%"
              size="full"
            >
              <template #trigger="{ open }">
                <Button variant="outline" @click="open">
                  大尺寸 (Full)
                </Button>
              </template>
              <div class="space-y-4">
                <p class="text-sm">
                  大尺寸对话框内容，宽度为视窗的 95%，高度也会根据内容自适应。
                </p>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div class="p-4 border border-border rounded-lg">
                    <h4 class="font-medium mb-2">
                      功能区域 1
                    </h4>
                    <p class="text-sm text-muted-foreground">
                      这里可以放置更多的内容和功能。
                    </p>
                  </div>
                  <div class="p-4 border border-border rounded-lg">
                    <h4 class="font-medium mb-2">
                      功能区域 2
                    </h4>
                    <p class="text-sm text-muted-foreground">
                      大尺寸模式适合展示较多的界面内容。
                    </p>
                  </div>
                </div>
              </div>
              <template #footer>
                <Button variant="secondary" @click="sizeFullDialog = false">
                  取消
                </Button>
                <Button @click="sizeFullDialog = false">
                  确定
                </Button>
              </template>
            </Dialog>
          </div>
        </CodePreview>

        <CodePreview :code="fullscreenCode">
          <Dialog
            v-model="sizeFullscreenDialog"
            title="全屏对话框"
            description="这是一个完全覆盖整个页面的全屏对话框"
            size="fullscreen"
          >
            <template #trigger="{ open }">
              <Button variant="outline" @click="open">
                全屏 (Fullscreen)
              </Button>
            </template>
            <div class="space-y-6">
              <p class="text-sm">
                全屏对话框完全覆盖整个页面，没有边距和圆角，适合需要最大显示空间的场景。
              </p>

              <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div class="p-6 border border-border rounded-lg">
                  <h4 class="font-medium mb-3">
                    数据面板
                  </h4>
                  <div class="space-y-2">
                    <div class="flex justify-between">
                      <span class="text-sm">用户数量</span>
                      <span class="text-sm font-medium">1,234</span>
                    </div>
                    <div class="flex justify-between">
                      <span class="text-sm">活跃用户</span>
                      <span class="text-sm font-medium">856</span>
                    </div>
                    <div class="flex justify-between">
                      <span class="text-sm">转化率</span>
                      <span class="text-sm font-medium">69.3%</span>
                    </div>
                  </div>
                </div>

                <div class="p-6 border border-border rounded-lg">
                  <h4 class="font-medium mb-3">
                    快速操作
                  </h4>
                  <div class="space-y-2">
                    <Button size="sm" class="w-full">
                      新建项目
                    </Button>
                    <Button size="sm" variant="outline" class="w-full">
                      导入数据
                    </Button>
                    <Button size="sm" variant="ghost" class="w-full">
                      导出报告
                    </Button>
                  </div>
                </div>

                <div class="p-6 border border-border rounded-lg">
                  <h4 class="font-medium mb-3">
                    系统状态
                  </h4>
                  <div class="space-y-2">
                    <div class="flex items-center space-x-2">
                      <div class="w-2 h-2 bg-green-500 rounded-full" />
                      <span class="text-sm">服务正常</span>
                    </div>
                    <div class="flex items-center space-x-2">
                      <div class="w-2 h-2 bg-green-500 rounded-full" />
                      <span class="text-sm">数据库连接</span>
                    </div>
                    <div class="flex items-center space-x-2">
                      <div class="w-2 h-2 bg-yellow-500 rounded-full" />
                      <span class="text-sm">队列待处理</span>
                    </div>
                  </div>
                </div>
              </div>

              <div class="p-6 border border-border rounded-lg">
                <h4 class="font-medium mb-3">
                  内容区域
                </h4>
                <p class="text-sm text-muted-foreground mb-4">
                  全屏模式可以充分利用屏幕空间，展示复杂的数据表格、图表、编辑器等需要大量空间的组件。
                </p>
                <div class="h-32 bg-muted rounded-md flex items-center justify-center">
                  <span class="text-muted-foreground">这里可以放置图表、表格或其他复杂组件</span>
                </div>
              </div>
            </div>

            <template #footer>
              <Button variant="secondary" @click="sizeFullscreenDialog = false">
                取消
              </Button>
              <Button @click="sizeFullscreenDialog = false">
                确定
              </Button>
            </template>
          </Dialog>
        </CodePreview>
      </section>

      <!-- 自动链式弹出演示 -->
      <section class="space-y-4">
        <div>
          <h2 class="text-xl font-semibold">
            自动链式弹出
          </h2>
          <p class="text-sm text-muted-foreground mt-2">
            监听窗口关闭事件，自动弹出下一个窗口。适合首页登录框 → Banner → 广告等场景
          </p>
        </div>

        <CodePreview :code="autoChainCode">
          <div class="space-y-4">
            <Button @click="startAutoChain">
              开始自动链式弹出
            </Button>

            <div class="bg-green-50 border border-green-200 rounded-md p-3">
              <p class="text-sm text-green-700 font-medium mb-2">
                🚀 超简单用法：
              </p>
              <code class="text-sm bg-white px-2 py-1 rounded border block mb-2">
                const start = useAutoChain(dialog1, dialog2, dialog3)
              </code>
              <p class="text-sm text-green-700">
                一行代码创建，自动监听关闭事件，无需手动设置！
              </p>
            </div>

            <!-- 登录框 -->
            <Dialog
              v-model="sequentialDialog1"
              title="用户登录"
              description="请登录您的账户"
              size="sm"
            >
              <div class="space-y-4">
                <div class="space-y-2">
                  <Label for="username">用户名</Label>
                  <Input id="username" placeholder="请输入用户名" />
                </div>
                <div class="space-y-2">
                  <Label for="password">密码</Label>
                  <Input id="password" type="password" placeholder="请输入密码" />
                </div>
              </div>
              <template #footer>
                <Button variant="secondary" @click="sequentialDialog1 = false">
                  取消
                </Button>
                <Button @click="sequentialDialog1 = false">
                  登录
                </Button>
              </template>
            </Dialog>

            <!-- Banner框 -->
            <Dialog
              v-model="sequentialDialog2"
              title="🎉 欢迎回来！"
              description="查看最新功能和优惠活动"
              size="md"
            >
              <div class="space-y-4">
                <div class="bg-blue-50 border border-blue-200 rounded-md p-4">
                  <h4 class="font-medium text-blue-800 mb-2">
                    新功能上线
                  </h4>
                  <p class="text-sm text-blue-700">
                    我们推出了全新的对话框组件库，支持多种样式和交互模式。
                  </p>
                </div>
                <div class="bg-orange-50 border border-orange-200 rounded-md p-4">
                  <h4 class="font-medium text-orange-800 mb-2">
                    限时优惠
                  </h4>
                  <p class="text-sm text-orange-700">
                    现在升级享受9折优惠，仅限本月！
                  </p>
                </div>
              </div>
              <template #footer>
                <Button @click="sequentialDialog2 = false">
                  我知道了
                </Button>
              </template>
            </Dialog>

            <!-- 广告框 -->
            <Dialog
              v-model="sequentialDialog3"
              title="特惠活动"
              description="不要错过这个绝佳机会"
              size="sm"
            >
              <div class="space-y-4">
                <div class="text-center">
                  <div class="text-2xl font-bold text-red-600 mb-2">
                    限时优惠
                  </div>
                  <div class="text-lg mb-4">
                    立享8折优惠
                  </div>
                  <div class="bg-red-50 border border-red-200 rounded-md p-3">
                    <p class="text-sm text-red-700">
                      ⏰ 活动仅剩24小时
                    </p>
                  </div>
                </div>
              </div>
              <template #footer>
                <Button variant="secondary" @click="sequentialDialog3 = false">
                  稍后再看
                </Button>
                <Button @click="sequentialDialog3 = false">
                  立即查看
                </Button>
              </template>
            </Dialog>
          </div>
        </CodePreview>
      </section>

      <!-- 背景图片弹窗演示 -->
      <section class="space-y-4">
        <div>
          <h2 class="text-xl font-semibold">
            背景图片弹窗
          </h2>
          <p class="text-sm text-muted-foreground mt-2">
            通过插槽自定义实现背景图片弹窗，可自定义背景和关闭按钮位置
          </p>
        </div>

        <CodePreview :code="imageDialogCode">
          <Dialog
            v-model="imageDialog"
            custom
            size="md"
          >
            <template #trigger="{ open }">
              <Button @click="open">
                背景图片弹窗
              </Button>
            </template>

            <template #default="{ close }">
              <!-- 自定义背景图片容器 -->
              <div class="relative w-full h-80 bg-gradient-to-br from-purple-400 via-pink-500 to-red-500 rounded-lg overflow-hidden">
                <!-- 内容区域 -->
                <div class="relative z-10 p-6 h-full flex flex-col justify-center text-white text-center">
                  <h3 class="text-xl font-bold mb-2">
                    自定义标题
                  </h3>
                  <p class="text-sm opacity-90">
                    自定义内容
                  </p>
                </div>

                <!-- 关闭按钮 - 右上角 -->
                <button
                  class="absolute top-4 right-4 w-8 h-8 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-colors"
                  @click="close"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </template>
          </Dialog>
        </CodePreview>
      </section>
    </div>
  </div>
</template>
