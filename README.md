# Max UI

<div align="center">
  <h1>Max UI</h1>
  <p>现代化的 Vue 3 组件库，基于 UnoCSS 构建</p>

  <p>
    <a href="#特性">特性</a> •
    <a href="#快速开始">快速开始</a> •
    <a href="#组件">组件</a> •
    <a href="#开发">开发</a>
  </p>
</div>

## 简介

Max UI 是一个现代化的 Vue 3 组件库，采用 shadcn-vue 的设计理念，提供优雅的组件和出色的开发体验。通过 CLI 工具，你可以像使用 shadcn-vue 一样，通过命令行轻松添加组件到你的项目中。

## 特性

- 🎨 **现代设计** - 基于现代设计系统，提供优雅的视觉体验
- 🚀 **Vue 3 + TypeScript** - 完整的 TypeScript 支持，类型安全
- 🎯 **UnoCSS 驱动** - 基于 UnoCSS 的原子化 CSS，高性能且灵活
- 📦 **CLI 工具** - 像 shadcn-vue 一样的命令行工具，快速添加组件
- 🔧 **高度可定制** - 基于 class-variance-authority 的变体系统
- 📱 **响应式设计** - 所有组件都支持响应式设计
- ♿ **无障碍访问** - 遵循 WAI-ARIA 标准，提供良好的可访问性
- 🌙 **深色模式** - 内置深色模式支持

## 技术栈

- **Vue 3** - 渐进式 JavaScript 框架
- **TypeScript** - 类型安全的 JavaScript
- **UnoCSS** - 即时原子化 CSS 引擎
- **class-variance-authority** - 组件变体管理
- **Nuxt 4** - 演示站点框架

## 快速开始

### 安装 CLI

```bash
# 使用 npm
npm install -g @max-ui/cli

# 使用 pnpm
pnpm add -g @max-ui/cli

# 使用 yarn
yarn global add @max-ui/cli
```

### 初始化项目

在你的 Vue 3 项目中运行：

```bash
max-ui init
```

这将会：
- 创建配置文件 `max-ui.json`
- 设置组件安装路径
- 配置项目类型（Vue 3、Nuxt 3/4、Vite 等）

### 添加组件

```bash
# 添加单个组件
max-ui add button

# 添加多个组件
max-ui add button dialog input

# 查看所有可用组件
max-ui list
```

### 使用组件

```vue
<script setup>
import Button from '~/components/ui/button/Button.vue'
</script>

<template>
  <Button>点击我</Button>
  <Button variant="outline">
    轮廓按钮
  </Button>
  <Button variant="ghost" size="sm">
    小按钮
  </Button>
</template>
```

## 组件

Max UI 提供了丰富的组件库，所有组件都支持多种变体和尺寸。

### 可用组件

| 组件 | 描述 | 状态 |
|------|------|------|
| `button` | 按钮组件，支持多种变体和尺寸 | ✅ |
| `dialog` | 模态对话框组件 | ✅ |
| `input` | 表单输入组件 | ✅ |
| `select` | 下拉选择组件 | ✅ |
| `tabs` | 标签页组件 | ✅ |
| `form` | 表单组件，支持验证 | ✅ |
| `card` | 卡片容器组件 | ✅ |
| `badge` | 徽章组件 | ✅ |
| `checkbox` | 复选框组件 | ✅ |
| `loading` | 加载状态组件 | ✅ |
| `panel` | 可折叠面板组件 | ✅ |
| `alert-dialog` | 警告对话框组件 | ✅ |
| `code-panel` | 代码展示组件 | ✅ |
| `verification-code` | 验证码输入组件 | ✅ |
| `infinite-scroll` | 无限滚动组件 | ✅ |

### 组件示例

#### Button 组件

```vue
<template>
  <!-- 基础按钮 -->
  <Button>默认按钮</Button>

  <!-- 不同变体 -->
  <Button variant="secondary">
    次要按钮
  </Button>
  <Button variant="outline">
    轮廓按钮
  </Button>
  <Button variant="ghost">
    幽灵按钮
  </Button>
  <Button variant="destructive">
    危险按钮
  </Button>

  <!-- 不同尺寸 -->
  <Button size="sm">
    小按钮
  </Button>
  <Button size="lg">
    大按钮
  </Button>

  <!-- 作为链接 -->
  <Button as="a" href="/docs">
    链接按钮
  </Button>
</template>
```

#### Dialog 组件

```vue
<script setup>
import { ref } from 'vue'

const showDialog = ref(false)
</script>

<template>
  <Button @click="showDialog = true">
    打开对话框
  </Button>

  <Dialog v-model="showDialog" title="确认操作">
    <p>你确定要执行此操作吗？</p>

    <template #footer>
      <Button variant="outline" @click="showDialog = false">
        取消
      </Button>
      <Button @click="handleConfirm">
        确认
      </Button>
    </template>
  </Dialog>
</template>
```

#### Form 组件

```vue
<script setup>
import { ref } from 'vue'

const formData = ref({
  name: '',
  email: ''
})

const rules = {
  name: { required: true, message: '请输入姓名' },
  email: { required: true, pattern: /^[^\s@]+@[^\s@][^\s.@]*\.[^\s@]+$/, message: '请输入有效邮箱' }
}
</script>

<template>
  <Form :model="formData" :rules="rules" @submit="handleSubmit">
    <FormItem label="姓名" name="name">
      <Input v-model="formData.name" placeholder="请输入姓名" />
    </FormItem>

    <FormItem label="邮箱" name="email">
      <Input v-model="formData.email" type="email" placeholder="请输入邮箱" />
    </FormItem>

    <Button type="submit">
      提交
    </Button>
  </Form>
</template>
```

## 开发

### 本地开发

1. **克隆仓库**

```bash
git clone https://github.com/your-username/max-ui.git
cd max-ui
```

2. **安装依赖**

```bash
# 安装根目录依赖
npm install

# 安装所有 workspace 依赖
npm install --workspaces
```

3. **启动演示站**

```bash
# 方式一：在根目录运行
npm run dev

# 方式二：进入 docs 目录运行
cd docs
bun dev
```

演示站将在 `http://localhost:3000` 启动。

### 开发 CLI

```bash
# 开发模式（监听文件变化）
npm run dev:cli

# 构建 CLI
npm run build:cli

# 本地测试 CLI
cd packages/cli
npm link
max-ui --help
```

### 添加新组件

1. **在 `packages/ui/components` 中创建组件**

```bash
mkdir packages/ui/components/your-component
```

2. **创建组件文件**

```vue
<!-- packages/ui/components/your-component/YourComponent.vue -->
<script setup lang="ts">
// 组件逻辑
</script>

<template>
  <!-- 组件模板 -->
</template>
```

3. **创建类型定义**

```typescript
// packages/ui/components/your-component/index.ts
export { default as YourComponent } from './YourComponent.vue'
```

4. **同步到 Registry**

```bash
npm run sync:registry
```

5. **在演示站中添加示例**

在 `docs/app/pages/ui/` 中创建对应的演示页面。

### 构建和发布

```bash
# 构建所有包
npm run build:all

# 发布 CLI 到 npm
cd packages/cli
npm publish

# 发布 UI 包到 npm
cd packages/ui
npm publish
```

## 项目结构

这是一个 monorepo 项目，使用 npm workspaces 管理多个包：

```
max-ui/
├── packages/
│   ├── cli/                    # CLI 工具包
│   │   ├── src/
│   │   │   ├── commands/       # CLI 命令
│   │   │   ├── utils/          # 工具函数
│   │   │   └── types/          # 类型定义
│   │   └── package.json
│   └── ui/                     # UI 组件包
│       ├── components/         # 所有组件
│       ├── index.js           # 组件导出
│       └── package.json
├── docs/                       # 演示站点 (Nuxt 4)
│   ├── app/
│   │   ├── components/ui/      # 软链接到 packages/ui/components
│   │   └── pages/ui/           # 组件演示页面
│   └── package.json
├── public/registry/            # Registry API
│   ├── index.json             # 组件索引
│   └── default/ui/            # 组件文件
├── scripts/
│   └── sync-registry.js       # 同步组件到 registry
└── package.json               # 根配置
```

### 包说明

- **`@max-ui/cli`** - CLI 工具，用户通过它安装组件
- **`@max-ui/ui`** - UI 组件包，包含所有组件源码
- **`docs`** - 演示站点，展示所有组件的使用方法
- **`public/registry`** - 组件注册表，CLI 从这里下载组件文件

### 工作流程

1. **开发组件** → `packages/ui/components/`
2. **同步到 Registry** → `npm run sync:registry`
3. **演示站展示** → `docs/app/pages/ui/`
4. **用户安装** → `max-ui add component-name`

## 贡献

我们欢迎所有形式的贡献！

### 如何贡献

1. **Fork 项目**
2. **创建功能分支** (`git checkout -b feature/amazing-feature`)
3. **提交更改** (`git commit -m 'Add some amazing feature'`)
4. **推送到分支** (`git push origin feature/amazing-feature`)
5. **创建 Pull Request**

### 贡献指南

- 遵循现有的代码风格
- 为新组件添加 TypeScript 类型定义
- 在演示站中添加组件示例
- 更新相关文档
- 确保所有测试通过

### 报告问题

如果你发现了 bug 或有功能建议，请在 [GitHub Issues](https://github.com/your-username/max-ui/issues) 中创建 issue。

## 许可证

本项目基于 [MIT 许可证](LICENSE) 开源。

## 致谢

- 感谢 [shadcn/ui](https://ui.shadcn.com/) 提供的设计灵感
- 感谢 [shadcn-vue](https://www.shadcn-vue.com/) 的 Vue 实现参考
- 感谢所有贡献者的支持

## 联系方式

- **作者**: Your Name
- **邮箱**: your.email@example.com
- **GitHub**: [@your-username](https://github.com/your-username)
- **演示站**: [https://max-ui-demo.vercel.app](https://max-ui-demo.vercel.app)

---

<div align="center">
  <p>如果这个项目对你有帮助，请给它一个 ⭐️</p>
</div>
