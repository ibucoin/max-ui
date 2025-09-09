import { createApp, ref, nextTick, type App } from 'vue'
import MessageBox from './MessageBox.vue'

export interface MessageBoxOptions {
  title?: string
  messageType?: 'info' | 'success' | 'warning' | 'error'
  confirmButtonText?: string
  cancelButtonText?: string
  showCancelButton?: boolean
  showConfirmButton?: boolean
  beforeClose?: (action: string, done: () => void) => void
  persistent?: boolean
}

class MessageBoxManager {
  private instances: Set<App> = new Set()

  private createInstance(
    type: 'alert' | 'confirm',
    message: string,
    title?: string,
    options: MessageBoxOptions = {}
  ): Promise<void> {
    return new Promise((resolve, reject) => {
      const container = document.createElement('div')
      document.body.appendChild(container)

      const open = ref(true)

      const defaultOptions: MessageBoxOptions = {
        title: title || '提示',
        messageType: 'info',
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        showConfirmButton: true,
        persistent: true,
        ...options
      }

      // 根据类型设置默认行为
      if (type === 'confirm') {
        defaultOptions.showCancelButton = defaultOptions.showCancelButton !== false
      }

      const app = createApp(MessageBox, {
        modelValue: open.value,
        type,
        message,
        ...defaultOptions,
        'onUpdate:modelValue': (value: boolean) => {
          open.value = value
          if (!value) {
            cleanup()
          }
        },
        onConfirm: () => {
          resolve()
          cleanup()
        },
        onCancel: () => {
          reject(new Error('User canceled'))
          cleanup()
        },
        onClose: (action: string) => {
          if (action === 'cancel') {
            reject(new Error('User canceled'))
          }
        }
      })

      const cleanup = async () => {
        await nextTick()
        app.unmount()
        this.instances.delete(app)
        if (container.parentNode) {
          container.parentNode.removeChild(container)
        }
      }

      this.instances.add(app)
      app.mount(container)
    })
  }

  alert(message: string, title?: string, options?: MessageBoxOptions): Promise<void> {
    return this.createInstance('alert', message, title, {
      messageType: 'info',
      showCancelButton: false,
      ...options
    })
  }

  confirm(message: string, title?: string, options?: MessageBoxOptions): Promise<void> {
    return this.createInstance('confirm', message, title, {
      messageType: 'warning',
      ...options
    })
  }

  // 便捷方法
  success(message: string, title?: string, options?: MessageBoxOptions): Promise<void> {
    return this.alert(message, title, {
      messageType: 'success',
      ...options
    })
  }

  warning(message: string, title?: string, options?: MessageBoxOptions): Promise<void> {
    return this.alert(message, title, {
      messageType: 'warning',
      ...options
    })
  }

  error(message: string, title?: string, options?: MessageBoxOptions): Promise<void> {
    return this.alert(message, title, {
      messageType: 'error',
      ...options
    })
  }

  info(message: string, title?: string, options?: MessageBoxOptions): Promise<void> {
    return this.alert(message, title, {
      messageType: 'info',
      ...options
    })
  }

  closeAll(): void {
    this.instances.forEach(app => {
      app.unmount()
    })
    this.instances.clear()
  }
}

// 创建全局实例
const messageBox = new MessageBoxManager()

// 导出 composable
export function useMessageBox() {
  return {
    alert: messageBox.alert.bind(messageBox),
    confirm: messageBox.confirm.bind(messageBox),
    success: messageBox.success.bind(messageBox),
    warning: messageBox.warning.bind(messageBox),
    error: messageBox.error.bind(messageBox),
    info: messageBox.info.bind(messageBox),
    closeAll: messageBox.closeAll.bind(messageBox)
  }
}

// 默认导出全局实例
export default messageBox
