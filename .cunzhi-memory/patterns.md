# 常用模式和最佳实践

- Max UI组件库架构模式：1) 组件位于app/components/Max/[ComponentName]/ 2) 每个组件包含index.ts(样式变体)和ComponentName.vue(实现) 3) 使用cn函数处理样式类合并和冲突解决 4) 基于UnoCSS + class-variance-authority的样式系统 5) 完整TypeScript类型支持
- Max UI最终架构：1) 每个组件独立文件夹 2) Button/index.ts导出样式变体 3) Button/Button.vue实现组件 4) 使用Nuxt自动导入，无需手动import 5) UnoCSS使用presetUno()自动扫描类名 6) 避免使用复杂的统一入口文件
