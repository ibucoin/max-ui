import fetch from 'node-fetch'
import fs from 'fs-extra'
import path from 'path'
import inquirer from 'inquirer'
import chalk from 'chalk'
import { ComponentConfig, Config } from '../types/index.js'

export async function getComponentConfig(registryUrl: string, componentName: string): Promise<ComponentConfig> {
  const url = `${registryUrl}/default/ui/${componentName}.json`
  
  try {
    const response = await fetch(url)
    if (!response.ok) {
      throw new Error(`Component "${componentName}" not found`)
    }
    
    return await response.json() as ComponentConfig
  } catch (error) {
    throw new Error(`Failed to fetch component config: ${error.message}`)
  }
}

export async function getAvailableComponents(registryUrl: string): Promise<Array<{ name: string; description?: string }>> {
  const url = `${registryUrl}/index.json`
  
  try {
    const response = await fetch(url)
    if (!response.ok) {
      throw new Error('Failed to fetch component list')
    }
    
    const data = await response.json() as { components: Array<{ name: string; description?: string }> }
    return data.components
  } catch (error) {
    throw new Error(`Failed to fetch component list: ${error.message}`)
  }
}

export async function downloadComponent(componentConfig: ComponentConfig, config: Config, force = false): Promise<boolean> {
  const { name, files, dependencies } = componentConfig
  const targetDir = path.resolve(process.cwd(), config.componentsPath, name)

  // Check if component already exists
  const existingFiles: string[] = []
  for (const file of files) {
    const targetPath = path.join(targetDir, file.name)
    if (await fs.pathExists(targetPath)) {
      existingFiles.push(file.name)
    }
  }

  // Ask for confirmation if files exist (unless force flag is used)
  if (existingFiles.length > 0 && !force) {
    console.log(chalk.yellow(`\n⚠ The following files already exist:`))
    existingFiles.forEach(file => {
      console.log(chalk.gray(`  - ${path.join(config.componentsPath, name, file)}`))
    })

    const shouldOverwrite = await inquirer.prompt([{
      type: 'confirm',
      name: 'overwrite',
      message: 'Do you want to overwrite these files?',
      default: false
    }])

    if (!shouldOverwrite.overwrite) {
      console.log(chalk.gray('Component installation cancelled.'))
      return false
    }
  }

  // Create target directory
  await fs.ensureDir(targetDir)

  // Download each file
  for (const file of files) {
    const fileUrl = `${config.registry}/default/ui/${name}/${file.name}`
    const targetPath = path.join(targetDir, file.name)

    try {
      const response = await fetch(fileUrl)
      if (!response.ok) {
        throw new Error(`Failed to download ${file.name}`)
      }

      const content = await response.text()
      await fs.writeFile(targetPath, content, 'utf-8')
    } catch (error) {
      throw new Error(`Failed to download ${file.name}: ${error.message}`)
    }
  }

  // TODO: Install dependencies if needed
  if (dependencies && dependencies.length > 0) {
    console.log(`Note: This component requires: ${dependencies.join(', ')}`)
  }

  return true
}
