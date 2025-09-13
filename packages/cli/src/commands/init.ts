import path from 'node:path'
import chalk from 'chalk'
import { Command } from 'commander'
import fs from 'fs-extra'
import inquirer from 'inquirer'
import { createConfig } from '../utils/config.js'

// 主题CSS内容
const THEME_CSS = `/* Max UI Theme Variables */
:root {
  /* Primary colors */
  --primary: 222.2 84% 4.9%;
  --primary-foreground: 210 40% 98%;

  /* Secondary colors */
  --secondary: 210 40% 96%;
  --secondary-foreground: 222.2 84% 4.9%;

  /* Destructive colors */
  --destructive: 0 84.2% 60.2%;
  --destructive-foreground: 210 40% 98%;

  /* Background colors */
  --background: 0 0% 100%;
  --foreground: 222.2 84% 4.9%;

  /* Border and muted colors */
  --border: 214.3 31.8% 91.4%;
  --input: 214.3 31.8% 91.4%;
  --ring: 222.2 84% 4.9%;

  /* Muted colors */
  --muted: 210 40% 96%;
  --muted-foreground: 215.4 16.3% 46.9%;

  /* Accent colors */
  --accent: 210 40% 96%;
  --accent-foreground: 222.2 84% 4.9%;

  /* Card colors */
  --card: 0 0% 100%;
  --card-foreground: 222.2 84% 4.9%;

  /* Popover colors */
  --popover: 0 0% 100%;
  --popover-foreground: 222.2 84% 4.9%;

  /* Radius */
  --radius: 0.5rem;
}

.dark {
  --primary: 210 40% 98%;
  --primary-foreground: 222.2 84% 4.9%;

  --secondary: 217.2 32.6% 17.5%;
  --secondary-foreground: 210 40% 98%;

  --destructive: 0 62.8% 30.6%;
  --destructive-foreground: 210 40% 98%;

  --background: 222.2 84% 4.9%;
  --foreground: 210 40% 98%;

  --border: 217.2 32.6% 17.5%;
  --input: 217.2 32.6% 17.5%;
  --ring: 212.7 26.8% 83.9%;

  --muted: 217.2 32.6% 17.5%;
  --muted-foreground: 215 20.2% 65.1%;

  --accent: 217.2 32.6% 17.5%;
  --accent-foreground: 210 40% 98%;

  --card: 222.2 84% 4.9%;
  --card-foreground: 210 40% 98%;

  --popover: 222.2 84% 4.9%;
  --popover-foreground: 210 40% 98%;
}

/* Base styles */
* {
  border-color: hsl(var(--border));
}

body {
  background-color: hsl(var(--background));
  color: hsl(var(--foreground));
}`

// UnoCSS配置内容
const UNO_CONFIG = `import { defineConfig } from 'unocss'

export default defineConfig({
  theme: {
    colors: {
      border: 'hsl(var(--border))',
      input: 'hsl(var(--input))',
      ring: 'hsl(var(--ring))',
      background: 'hsl(var(--background))',
      foreground: 'hsl(var(--foreground))',
      primary: {
        DEFAULT: 'hsl(var(--primary))',
        foreground: 'hsl(var(--primary-foreground))',
      },
      secondary: {
        DEFAULT: 'hsl(var(--secondary))',
        foreground: 'hsl(var(--secondary-foreground))',
      },
      destructive: {
        DEFAULT: 'hsl(var(--destructive))',
        foreground: 'hsl(var(--destructive-foreground))',
      },
      muted: {
        DEFAULT: 'hsl(var(--muted))',
        foreground: 'hsl(var(--muted-foreground))',
      },
      accent: {
        DEFAULT: 'hsl(var(--accent))',
        foreground: 'hsl(var(--accent-foreground))',
      },
      popover: {
        DEFAULT: 'hsl(var(--popover))',
        foreground: 'hsl(var(--popover-foreground))',
      },
      card: {
        DEFAULT: 'hsl(var(--card))',
        foreground: 'hsl(var(--card-foreground))',
      },
    },
    borderRadius: {
      lg: 'var(--radius)',
      md: 'calc(var(--radius) - 2px)',
      sm: 'calc(var(--radius) - 4px)',
    },
  },
})`

async function checkDependencies(framework: string): Promise<void> {
  const packageJsonPath = path.resolve(process.cwd(), 'package.json')

  if (!await fs.pathExists(packageJsonPath)) {
    console.log(chalk.yellow('⚠ No package.json found. Please run this command in your project root.'))
    return
  }

  const packageJson = await fs.readJson(packageJsonPath)
  const dependencies = { ...packageJson.dependencies, ...packageJson.devDependencies }

  const requiredDeps = ['unocss']
  const missingDeps = requiredDeps.filter(dep => !dependencies[dep] && !dependencies[`@${dep}/nuxt`])

  if (missingDeps.length > 0) {
    console.log(chalk.yellow('\n⚠ Missing required dependencies:'))

    if (framework.includes('Nuxt')) {
      console.log(chalk.gray('Please install UnoCSS for Nuxt:'))
      console.log(chalk.blue('  npm install -D @unocss/nuxt'))
      console.log(chalk.gray('\nThen add it to your nuxt.config.ts modules:'))
      console.log(chalk.blue('  modules: [\'@unocss/nuxt\']'))
    }
    else {
      console.log(chalk.gray('Please install UnoCSS:'))
      console.log(chalk.blue('  npm install -D unocss'))
    }

    const shouldContinue = await inquirer.prompt([{
      type: 'confirm',
      name: 'continue',
      message: 'Continue without installing dependencies?',
      default: false,
    }])

    if (!shouldContinue.continue) {
      console.log(chalk.gray('Please install the required dependencies and run max-ui init again.'))
      process.exit(0)
    }
  }
}

async function setupThemeFiles(framework: string, cssPath: string): Promise<void> {
  // 创建CSS目录和文件
  const cssDir = path.resolve(process.cwd(), cssPath)
  const cssFile = path.join(cssDir, 'theme.css')

  await fs.ensureDir(cssDir)
  await fs.writeFile(cssFile, THEME_CSS, 'utf-8')

  // 创建UnoCSS配置文件
  const unoConfigPath = path.resolve(process.cwd(), 'uno.config.ts')
  if (!await fs.pathExists(unoConfigPath)) {
    await fs.writeFile(unoConfigPath, UNO_CONFIG, 'utf-8')
  }

  // 更新配置文件
  if (framework.includes('Nuxt')) {
    await updateNuxtConfig(cssPath)
  }
}

async function updateNuxtConfig(cssPath: string): Promise<void> {
  const configPath = path.resolve(process.cwd(), 'nuxt.config.ts')

  if (await fs.pathExists(configPath)) {
    const content = await fs.readFile(configPath, 'utf-8')

    // 检查是否已经包含CSS引用
    if (!content.includes('theme.css')) {
      // 对于Nuxt 4，./app/assets/css 应该转换为 ~/assets/css
      const nuxtCssPath = cssPath.replace('./app/', '~/').replace('./', '~/')
      const cssImport = `  css: [
    '${nuxtCssPath}/theme.css',
  ],`

      // 简单的配置更新（可以改进为更智能的AST解析）
      const updatedContent = content.replace(
        /export default defineNuxtConfig\(\{([\s\S]*?)\}\)/,
        (match, configContent) => {
          if (configContent.includes('css:')) {
            return match // 已经有CSS配置，不修改
          }
          return `export default defineNuxtConfig({
  ${cssImport}${configContent}
})`
        },
      )

      if (updatedContent !== content) {
        await fs.writeFile(configPath, updatedContent, 'utf-8')
      }
    }
  }
}

export const initCommand = new Command()
  .name('init')
  .description('Initialize Max UI in your project')
  .action(async () => {
    console.log(chalk.blue('Welcome to Max UI!'))
    console.log('This will configure Max UI for your project.\n')

    // 先询问框架类型，然后根据框架设置默认路径
    const frameworkAnswer = await inquirer.prompt([
      {
        type: 'list',
        name: 'framework',
        message: 'Which framework are you using?',
        choices: ['Vue 3', 'Nuxt 3', 'Nuxt 4', 'Vite'],
        default: 'Vue 3',
      },
    ])

    // 检查依赖
    await checkDependencies(frameworkAnswer.framework)

    // 根据框架设置默认路径
    const getDefaultPaths = (framework: string) => {
      switch (framework) {
        case 'Nuxt 4':
          return {
            components: './app/components/ui',
            utils: './app/lib/utils',
            css: './app/assets/css',
          }
        case 'Nuxt 3':
          return {
            components: './components/ui',
            utils: './lib/utils',
            css: './assets/css',
          }
        default:
          return {
            components: './components/ui',
            utils: './lib/utils',
            css: './assets/css',
          }
      }
    }

    const defaultPaths = getDefaultPaths(frameworkAnswer.framework)

    const answers = await inquirer.prompt([
      {
        type: 'input',
        name: 'componentsPath',
        message: 'Where would you like to install components?',
        default: defaultPaths.components,
      },
      {
        type: 'input',
        name: 'utilsPath',
        message: 'Where would you like to install utils?',
        default: defaultPaths.utils,
      },
      {
        type: 'confirm',
        name: 'typescript',
        message: 'Are you using TypeScript?',
        default: true,
      },
    ])

    // 合并答案
    const finalAnswers = {
      ...answers,
      framework: frameworkAnswer.framework,
      cssPath: defaultPaths.css,
    }

    try {
      await createConfig(finalAnswers)
      await setupThemeFiles(finalAnswers.framework, finalAnswers.cssPath)

      console.log(chalk.green('\n✓ Max UI initialized successfully!'))
      console.log(chalk.gray('Created:'))
      console.log(chalk.gray('  - max-ui.json'))
      console.log(chalk.gray(`  - ${finalAnswers.cssPath}/theme.css`))
      console.log(chalk.gray('  - uno.config.ts'))

      if (frameworkAnswer.framework.includes('Nuxt')) {
        console.log(chalk.gray('  - Updated nuxt.config.ts'))
      }

      console.log(chalk.gray('\nYou can now add components using:'))
      console.log(chalk.blue('  max-ui add button'))
    }
    catch (error) {
      console.error(chalk.red('Failed to initialize Max UI:'), (error as Error).message)
      process.exit(1)
    }
  })
