<script setup lang="ts">
interface Props {
  code: string
  title?: string
}

const props = defineProps<Props>()

const activeTab = ref('preview')

function setActiveTab(tab: string) {
  activeTab.value = tab
}
</script>

<template>
  <div class="border border-border rounded-lg overflow-hidden">
    <!-- 标签切换 -->
    <div class="border-b border-border bg-muted/30">
      <div class="flex">
        <button
          :class="[
            'px-4 py-2 text-sm font-medium border-b-2 transition-colors',
            activeTab === 'preview'
              ? 'border-primary text-primary bg-background'
              : 'border-transparent text-muted-foreground hover:text-foreground'
          ]"
          @click="setActiveTab('preview')"
        >
          Preview
        </button>
        <button
          :class="[
            'px-4 py-2 text-sm font-medium border-b-2 transition-colors',
            activeTab === 'code'
              ? 'border-primary text-primary bg-background'
              : 'border-transparent text-muted-foreground hover:text-foreground'
          ]"
          @click="setActiveTab('code')"
        >
          Code
        </button>
        <div v-if="title" class="ml-auto px-4 py-2 text-sm text-muted-foreground">
          {{ title }}
        </div>
      </div>
    </div>

    <!-- 内容区域 -->
    <div class="bg-background">
      <!-- Preview 内容 -->
      <div v-if="activeTab === 'preview'" class="p-6">
        <slot />
      </div>

      <!-- Code 内容 -->
      <div v-else-if="activeTab === 'code'" class="p-0">
        <pre class="p-4 text-sm overflow-x-auto bg-muted/50"><code>{{ code }}</code></pre>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* 自定义代码块样式 */
pre {
  font-family: 'JetBrains Mono', 'Fira Code', 'Monaco', 'Cascadia Code', monospace;
  margin: 0;
}

code {
  font-family: inherit;
}
</style>

