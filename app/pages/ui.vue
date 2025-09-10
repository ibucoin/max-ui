<script setup>
useHead({
  title: 'Max UI - 组件库演示',
})
</script>

<template>
  <div class="min-h-screen bg-background">
    <!-- 头部导航 -->
    <header class="border-b border-border bg-background/95 backdrop-blur">
      <div class="container mx-auto px-6 h-16 flex items-center">
        <h1 class="text-xl font-semibold text-foreground">
          Max UI
        </h1>
        <div class="ml-auto">
          <span class="text-sm text-muted-foreground">组件库演示</span>
        </div>
      </div>
    </header>

    <div class="container mx-auto px-6 py-6">
      <div class="grid grid-cols-12 gap-6">
        <!-- 左侧导航 -->
        <aside class="col-span-3">
          <nav class="sticky top-6">
            <div class="space-y-6">
              <!-- 组件分类 -->
              <div>
                <h3 class="text-sm font-medium text-foreground mb-3">
                  组件
                </h3>
                <ul class="space-y-1">
                  <li>
                    <NuxtLink
                      to="/ui/button"
                      class="block px-3 py-2 text-sm rounded-md transition-colors hover:bg-secondary hover:text-secondary-foreground"
                      active-class="bg-secondary text-secondary-foreground"
                    >
                      Button
                    </NuxtLink>
                  </li>
                  <li>
                    <NuxtLink
                      to="/ui/input"
                      class="block px-3 py-2 text-sm rounded-md transition-colors hover:bg-secondary hover:text-secondary-foreground"
                      active-class="bg-secondary text-secondary-foreground"
                    >
                      Input
                    </NuxtLink>
                  </li>
                  <li>
                    <NuxtLink
                      to="/ui/dialog"
                      class="block px-3 py-2 text-sm rounded-md transition-colors hover:bg-secondary hover:text-secondary-foreground"
                      active-class="bg-secondary text-secondary-foreground"
                    >
                      Dialog
                    </NuxtLink>
                  </li>
                  <li>
                    <NuxtLink
                      to="/ui/alert-dialog"
                      class="block px-3 py-2 text-sm rounded-md transition-colors hover:bg-secondary hover:text-secondary-foreground"
                      active-class="bg-secondary text-secondary-foreground"
                    >
                      Alert Dialog
                    </NuxtLink>
                  </li>
                  <li>
                    <NuxtLink
                      to="/ui/badge"
                      class="block px-3 py-2 text-sm rounded-md transition-colors hover:bg-secondary hover:text-secondary-foreground"
                      active-class="bg-secondary text-secondary-foreground"
                    >
                      Badge
                    </NuxtLink>
                  </li>
                  <li>
                    <NuxtLink
                      to="/ui/checkbox"
                      class="block px-3 py-2 text-sm rounded-md transition-colors hover:bg-secondary hover:text-secondary-foreground"
                      active-class="bg-secondary text-secondary-foreground"
                    >
                      Checkbox
                    </NuxtLink>
                  </li>
                  <li>
                    <NuxtLink
                      to="/ui/select"
                      class="block px-3 py-2 text-sm rounded-md transition-colors hover:bg-secondary hover:text-secondary-foreground"
                      active-class="bg-secondary text-secondary-foreground"
                    >
                      Select
                    </NuxtLink>
                  </li>
                  <li>
                    <NuxtLink
                      to="/ui/tabs"
                      class="block px-3 py-2 text-sm rounded-md transition-colors hover:bg-secondary hover:text-secondary-foreground"
                      active-class="bg-secondary text-secondary-foreground"
                    >
                      Tabs
                    </NuxtLink>
                  </li>
                  <li>
                    <NuxtLink
                      to="/ui/panel"
                      class="block px-3 py-2 text-sm rounded-md transition-colors hover:bg-secondary hover:text-secondary-foreground"
                      active-class="bg-secondary text-secondary-foreground"
                    >
                      Panel
                    </NuxtLink>
                  </li>
                  <li>
                    <NuxtLink
                      to="/ui/card"
                      class="block px-3 py-2 text-sm rounded-md transition-colors hover:bg-secondary hover:text-secondary-foreground"
                      active-class="bg-secondary text-secondary-foreground"
                    >
                      Card
                    </NuxtLink>
                  </li>
                  <li>
                    <NuxtLink
                      to="/ui/infinite-scroll"
                      class="block px-3 py-2 text-sm rounded-md transition-colors hover:bg-secondary hover:text-secondary-foreground"
                      active-class="bg-secondary text-secondary-foreground"
                    >
                      Infinite Scroll
                    </NuxtLink>
                  </li>
                  <li>
                    <NuxtLink
                      to="/ui/loading"
                      class="block px-3 py-2 text-sm rounded-md transition-colors hover:bg-secondary hover:text-secondary-foreground"
                      active-class="bg-secondary text-secondary-foreground"
                    >
                      Loading
                    </NuxtLink>
                  </li>
                  <li>
                    <NuxtLink
                      to="/ui/form"
                      class="block px-3 py-2 text-sm rounded-md transition-colors hover:bg-secondary hover:text-secondary-foreground"
                      active-class="bg-secondary text-secondary-foreground"
                    >
                      Form
                    </NuxtLink>
                  </li>
                </ul>
              </div>

              <!-- 布局分类 -->
              <div>
                <h3 class="text-sm font-medium text-foreground mb-3">
                  布局
                </h3>
                <ul class="space-y-1">
                  <li>
                    <span class="block px-3 py-2 text-sm text-muted-foreground cursor-not-allowed">
                      Container (即将推出)
                    </span>
                  </li>
                  <li>
                    <span class="block px-3 py-2 text-sm text-muted-foreground cursor-not-allowed">
                      Grid (即将推出)
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </nav>
        </aside>

        <!-- 右侧内容区域 -->
        <main class="col-span-9">
          <div class="bg-background rounded-lg border border-border p-6">
            <NuxtPage />
          </div>
        </main>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* 自定义滚动条样式 */
aside {
  scrollbar-width: thin;
  scrollbar-color: hsl(var(--border)) transparent;
}

aside::-webkit-scrollbar {
  width: 6px;
}

aside::-webkit-scrollbar-track {
  background: transparent;
}

aside::-webkit-scrollbar-thumb {
  background-color: hsl(var(--border));
  border-radius: 3px;
}
</style>
