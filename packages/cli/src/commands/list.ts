import { Command } from 'commander'
import chalk from 'chalk'
import { getAvailableComponents } from '../utils/registry.js'
import { getConfig } from '../utils/config.js'

export const listCommand = new Command()
  .name('list')
  .description('List all available components')
  .option('-r, --registry <url>', 'Custom registry URL')
  .action(async (options) => {
    try {
      const config = await getConfig()
      const registryUrl = options.registry || config.registry || 'https://your-domain.com/registry'
      
      const components = await getAvailableComponents(registryUrl)
      
      console.log(chalk.blue('\nAvailable Max UI Components:\n'))
      
      components.forEach(component => {
        console.log(`  ${chalk.green('●')} ${chalk.bold(component.name)}`)
        if (component.description) {
          console.log(`    ${chalk.gray(component.description)}`)
        }
        console.log()
      })
      
      console.log(chalk.gray('Use "max-ui add <component>" to install a component.'))
    } catch (error) {
      console.error(chalk.red('Failed to list components:'), error.message)
      process.exit(1)
    }
  })
