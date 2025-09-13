import { createApp, ref, nextTick, type App } from 'vue'
import AlertDialog from './AlertDialog.vue'

export interface AlertDialogOptions {
  title?: string
  description?: string
  variant?: 'default' | 'destructive'
  actionText?: string
  cancelText?: string
  showCancel?: boolean
  onAction?: () => void | Promise<void>
  onCancel?: () => void | Promise<void>
}

class AlertDialogManager {
  private instances: Set<App> = new Set()

  private createInstance(
    title: string,
    description?: string,
    options: AlertDialogOptions = {}
  ): Promise<boolean> {
    return new Promise((resolve) => {
      const container = document.createElement('div')
      document.body.appendChild(container)

      const open = ref(true)

      const defaultOptions: AlertDialogOptions = {
        title,
        description,
        variant: 'default',
        actionText: '确定',
        cancelText: '取消',
        showCancel: true,
        ...options
      }

      const app = createApp(AlertDialog, {
        modelValue: open.value,
        ...defaultOptions,
        'onUpdate:modelValue': (value: boolean) => {
          open.value = value
          if (!value) {
            cleanup()
          }
        },
        onAction: async () => {
          if (defaultOptions.onAction) {
            await defaultOptions.onAction()
          }
          resolve(true)
          cleanup()
        },
        onCancel: async () => {
          if (defaultOptions.onCancel) {
            await defaultOptions.onCancel()
          }
          resolve(false)
          cleanup()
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

  // 确认对话框
  confirm(
    title: string, 
    description?: string, 
    options?: AlertDialogOptions
  ): Promise<boolean> {
    return this.createInstance(title, description, {
      variant: 'default',
      showCancel: true,
      ...options
    })
  }

  // 警告确认对话框
  confirmDestructive(
    title: string,
    description?: string,
    options?: AlertDialogOptions
  ): Promise<boolean> {
    return this.createInstance(title, description, {
      variant: 'destructive',
      actionText: '删除',
      showCancel: true,
      ...options
    })
  }

  // 信息提示对话框
  alert(
    title: string,
    description?: string,
    options?: AlertDialogOptions
  ): Promise<boolean> {
    return this.createInstance(title, description, {
      variant: 'default',
      showCancel: false,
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
const alertDialog = new AlertDialogManager()

// 导出 composable
export function useAlertDialog() {
  return {
    confirm: alertDialog.confirm.bind(alertDialog),
    confirmDestructive: alertDialog.confirmDestructive.bind(alertDialog),
    alert: alertDialog.alert.bind(alertDialog),
    closeAll: alertDialog.closeAll.bind(alertDialog)
  }
}

// 导出组件和类型
export { AlertDialog }
export type { AlertDialogOptions }

// 默认导出全局实例
export default alertDialog
