<script setup lang="ts">
import { ref } from 'vue'

interface Props {
  code: string
  title?: string
  language?: string
  showCopyButton?: boolean
  defaultTab?: 'preview' | 'code'
}

const props = withDefaults(defineProps<Props>(), {
  language: 'vue',
  showCopyButton: true,
  defaultTab: 'preview',
})

const activeTab = ref(props.defaultTab)
const isCopied = ref(false)

function setActiveTab(tab: 'preview' | 'code') {
  activeTab.value = tab
}

async function copyCode() {
  try {
    await navigator.clipboard.writeText(props.code)
    isCopied.value = true
    setTimeout(() => {
      isCopied.value = false
    }, 2000)
  }
  catch (err) {
    console.error('Failed to copy code:', err)
  }
}
</script>

<template>
  <div class="border border-border rounded-lg overflow-hidden">
    <!-- 标签切换 -->
    <div class="border-b border-border bg-muted/30">
      <div class="flex items-center">
        <button
          class="px-4 py-2 text-sm font-medium border-b-2 transition-colors"
          :class="[
            activeTab === 'preview'
              ? 'border-primary text-primary bg-background'
              : 'border-transparent text-muted-foreground hover:text-foreground',
          ]"
          @click="setActiveTab('preview')"
        >
          Preview
        </button>
        <button
          class="px-4 py-2 text-sm font-medium border-b-2 transition-colors"
          :class="[
            activeTab === 'code'
              ? 'border-primary text-primary bg-background'
              : 'border-transparent text-muted-foreground hover:text-foreground',
          ]"
          @click="setActiveTab('code')"
        >
          Code
        </button>

        <!-- 标题 -->
        <div v-if="title" class="ml-auto px-4 py-2 text-sm text-muted-foreground">
          {{ title }}
        </div>

        <!-- 复制按钮 -->
        <button
          v-if="showCopyButton && activeTab === 'code'"
          class="ml-2 px-3 py-1 text-xs bg-muted hover:bg-muted/80 rounded transition-colors"
          @click="copyCode"
        >
          {{ isCopied ? '已复制' : '复制' }}
        </button>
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
