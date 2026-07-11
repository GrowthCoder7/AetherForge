#!/usr/bin/env bun

import {Command} from 'commander'
import { runHello } from './tui/hello';
const program = new Command()

program
    .name('AetherForge-build')
    .description('Aether Forge agent builder')
    .version('0.0.1');

program
    .command("hello")
    .action(async()=>{
        await runHello();
    })
    .description("Starts the agent and prompts to choose CLI/Telegram")

await program.parseAsync(process.argv)