import { watch } from 'vue'

/**
 * 自动链式弹出工具函数
 * @param dialogs - 对话框 ref 数组
 * @returns 启动函数
 */
export function useAutoChain(...dialogs: Array<any>) {
  let currentIndex = 0
  
  // 自动设置监听，无需手动调用
  dialogs.forEach((dialog, index) => {
    watch(dialog, (isOpen) => {
      if (!isOpen && currentIndex === index) {
        currentIndex++
        setTimeout(() => {
          if (dialogs[currentIndex]) {
            dialogs[currentIndex].value = true
          }
        }, 300)
      }
    })
  })
  
  // 返回开始函数
  return () => {
    currentIndex = 0
    if (dialogs[0]) {
      dialogs[0].value = true
    }
  }
}
