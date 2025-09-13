import { Command } from 'commander'
import chalk from 'chalk'
import ora from 'ora'
import { getComponentConfig, downloadComponent } from '../utils/registry.js'
import { getConfig } from '../utils/config.js'

export const addCommand = new Command()
  .name('add')
  .description('Add a component to your project')
  .argument('<components...>', 'Component names to add')
  .option('-r, --registry <url>', 'Custom registry URL')
  .action(async (components: string[], options) => {
    const spinner = ora('Adding components...').start()
    
    try {
      const config = await getConfig()
      const registryUrl = options.registry || config.registry || 'https://your-domain.com/registry'
      
      for (const componentName of components) {
        spinner.text = `Adding ${componentName}...`
        
        // Get component configuration
        const componentConfig = await getComponentConfig(registryUrl, componentName)
        
        // Download and install component
        await downloadComponent(componentConfig, config)
        
        spinner.succeed(`Added ${chalk.green(componentName)}`)
      }
      
      spinner.succeed('All components added successfully!')
    } catch (error) {
      spinner.fail(`Failed to add components: ${error.message}`)
      process.exit(1)
    }
  })
