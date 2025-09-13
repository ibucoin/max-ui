#!/usr/bin/env node

import fs from 'fs-extra'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rootDir = path.resolve(__dirname, '..')

const componentsDir = path.join(rootDir, 'packages/ui/components')
const registryDir = path.join(rootDir, 'public/registry/default/ui')

async function syncComponent(componentName) {
  const sourceDir = path.join(componentsDir, componentName)
  const targetDir = path.join(registryDir, componentName)
  
  if (!await fs.pathExists(sourceDir)) {
    console.log(`⚠️  Component ${componentName} not found in source`)
    return
  }
  
  // Ensure target directory exists
  await fs.ensureDir(targetDir)
  
  // Copy all files from source to target
  await fs.copy(sourceDir, targetDir, { overwrite: true })
  
  console.log(`✅ Synced ${componentName}`)
}

async function syncAllComponents() {
  console.log('🔄 Syncing components to registry...\n')
  
  try {
    const components = await fs.readdir(componentsDir)
    
    for (const component of components) {
      const componentPath = path.join(componentsDir, component)
      const stat = await fs.stat(componentPath)
      
      if (stat.isDirectory()) {
        await syncComponent(component)
      }
    }
    
    console.log('\n🎉 All components synced successfully!')
  } catch (error) {
    console.error('❌ Error syncing components:', error.message)
    process.exit(1)
  }
}

syncAllComponents()
