# 开发规范和规则

- Vue 3.4+类型扩展问题解决方案：当interface extends外部导入的类型时，需要添加 /* @vue-ignore */ 注释来避免编译器错误。这是Vue编译器的已知限制。
- UnoCSS最佳实践：避免使用safelist，改用presetUno()预设，它能自动扫描和生成所需的CSS类名。safelist维护困难且容易遗漏。
