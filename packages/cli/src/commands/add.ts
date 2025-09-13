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
  .option('-f, --force', 'Force overwrite existing files without confirmation')
  .action(async (components: string[], options) => {
    const spinner = ora('Adding components...').start()
    
    try {
      const config = await getConfig()
      const registryUrl = options.registry || config.registry || 'https://your-domain.com/registry'
      
      for (const componentName of components) {
        spinner.text = `Adding ${componentName}...`

        // Get component configuration
        const componentConfig = await getComponentConfig(registryUrl, componentName)

        // Stop spinner before potential user interaction
        spinner.stop()

        // Download and install component
        const installed = await downloadComponent(componentConfig, config, options.force)

        if (installed) {
          console.log(chalk.green(`✓ Added ${componentName}`))
        }

        // Restart spinner for next component if there are more
        if (components.indexOf(componentName) < components.length - 1) {
          spinner.start()
        }
      }

      console.log(chalk.green('\n✓ All components processed successfully!'))
    } catch (error) {
      spinner.fail(`Failed to add components: ${error.message}`)
      process.exit(1)
    }
  })
