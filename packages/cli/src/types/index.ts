export interface Config {
  componentsPath: string
  utilsPath: string
  typescript: boolean
  framework: string
  registry: string
}

export interface ComponentFile {
  name: string
  type: 'component' | 'style' | 'type' | 'util'
}

export interface ComponentConfig {
  name: string
  description?: string
  version: string
  files: ComponentFile[]
  dependencies?: string[]
  peerDependencies?: string[]
  registryDependencies?: string[]
}
