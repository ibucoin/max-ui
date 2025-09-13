#!/usr/bin/env node

import { Command } from 'commander'
import { addCommand } from './commands/add.js'
import { initCommand } from './commands/init.js'
import { listCommand } from './commands/list.js'

const program = new Command()

program
  .name('max-ui')
  .description('CLI tool for Max UI component library')
  .version('0.1.0')

program.addCommand(initCommand)
program.addCommand(addCommand)
program.addCommand(listCommand)

program.parse()
