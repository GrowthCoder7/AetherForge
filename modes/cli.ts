import {select,isCancel} from '@clack/prompts'
import chalk from 'chalk';
import { runHello } from '../tui/hello';

export async function runCli() {
    while(true){
        const mode = await select({
            message: 'Choose a CLI mode:',
            options: [
            { value: 'agent', label: 'Agent' },
            { value: 'plan', label: 'Plan' },
            { value: 'ask', label: 'Ask' },
            { value: 'back', label: '<- Back to main menu' },
            ],
        });

        if (mode=='back') {
            return await runHello();
        }

        if(isCancel(mode)){
            console.log('Exiting...');
            return;
        }

        if(mode === 'agent'){
            console.log(chalk.dim('Agent mode selected'))
        }else if(mode==='ask'){
            console.log(chalk.dim('Ask mode selected'))
        }else{
            console.log(chalk.dim('Plan mode selected'))
        }
    }
}