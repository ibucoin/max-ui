import type { Config } from '../types/index.js'
import path from 'node:path'
import fs from 'fs-extra'

const CONFIG_FILE = 'max-ui.json'

export async function getConfig(): Promise<Config> {
  try {
    const configPath = path.resolve(process.cwd(), CONFIG_FILE)
    if (await fs.pathExists(configPath)) {
      return await fs.readJson(configPath)
    }
  }
  catch (error) {
    // Config file doesn't exist or is invalid
  }

  // Return default config
  return {
    componentsPath: './components/ui',
    utilsPath: './lib/utils',
    typescript: true,
    framework: 'Vue 3',
    registry: 'http://localhost:3000/registry',
  }
}

export async function createConfig(config: Partial<Config>): Promise<void> {
  const configPath = path.resolve(process.cwd(), CONFIG_FILE)
  const fullConfig: Config = {
    componentsPath: config.componentsPath || './components/ui',
    utilsPath: config.utilsPath || './lib/utils',
    typescript: config.typescript ?? true,
    framework: config.framework || 'Vue 3',
    registry: config.registry || 'http://localhost:3000/registry',
  }

  await fs.writeJson(configPath, fullConfig, { spaces: 2 })
}
