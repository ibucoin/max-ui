import { Command } from 'commander'
import inquirer from 'inquirer'
import chalk from 'chalk'
import { createConfig } from '../utils/config.js'

export const initCommand = new Command()
  .name('init')
  .description('Initialize Max UI in your project')
  .action(async () => {
    console.log(chalk.blue('Welcome to Max UI!'))
    console.log('This will configure Max UI for your project.\n')
    
    const answers = await inquirer.prompt([
      {
        type: 'input',
        name: 'componentsPath',
        message: 'Where would you like to install components?',
        default: './components/ui'
      },
      {
        type: 'input',
        name: 'utilsPath',
        message: 'Where would you like to install utils?',
        default: './lib/utils'
      },
      {
        type: 'confirm',
        name: 'typescript',
        message: 'Are you using TypeScript?',
        default: true
      },
      {
        type: 'list',
        name: 'framework',
        message: 'Which framework are you using?',
        choices: ['Vue 3', 'Nuxt 3', 'Nuxt 4', 'Vite'],
        default: 'Vue 3'
      }
    ])
    
    try {
      await createConfig(answers)
      console.log(chalk.green('\n✓ Max UI initialized successfully!'))
      console.log(chalk.gray('You can now add components using:'))
      console.log(chalk.blue('  max-ui add button'))
    } catch (error) {
      console.error(chalk.red('Failed to initialize Max UI:'), error.message)
      process.exit(1)
    }
  })
