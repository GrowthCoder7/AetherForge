import { isCancel,text } from "@clack/prompts";
import chalk from "chalk";
import {defaultAgentConfig} from './types'
import {ActionTracker} from './ActionTracker'
import {ToolExecutor} from './ToolExecutor'

export async function runAgentMode(){
    console.log(chalk.dim('\nAgent mode selected\n'))

    const goal = await text({
        message: 'What would you like the agent to do?',
        placeholder: 'Enter task here:'
      });

    if(isCancel(goal)||goal.trim()){
        console.log('Exiting...')
        return;
    }

    const config = defaultAgentConfig();
    const tracker = new ActionTracker();
    const executor = new ToolExecutor(config,tracker);
    // const tools = createAgentTools
}