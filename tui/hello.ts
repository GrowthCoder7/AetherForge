import {select,isCancel} from '@clack/prompts'
import chalk, {Chalk} from 'chalk'
import figlet from 'figlet'
import { runCli } from '../modes/cli'

const BANNER_FONT = 'ANSI Shadow'
const SHADOW = chalk.hex('#5b4d9e')
const FACE = chalk.hex('#e8dcf8').bold

//Function that shows banner text
function printBannerWithShadow(ascii:string){
    const bannerLines = ascii.replace(/\s+$/,'').split('\n')
    const maxLen = Math.max(...bannerLines.map(line => line.length),0)
    const rowWidth = maxLen + 2

    for(const line of bannerLines){
        console.log(SHADOW('  '+line.padEnd(rowWidth)))
    }

    process.stdout.rawListeners(`\x1b[${bannerLines.length}A`);
    for(const line of bannerLines){
        console.log(FACE(line.padEnd(rowWidth)))
    }
    console.log()
}

export async function runHello(){
    let ascii:string;
    try {
        ascii=figlet.textSync('AetherForge', {font:BANNER_FONT})
    } catch (error) {
        ascii=figlet.textSync('AetherForge', {font:'Standard'})
    }

    printBannerWithShadow(ascii);

    const mode = await select({
    message: 'Choose a mode to proceed:',
    options: [
      { value: 'cli', label: 'CLI' },
      { value: 'telegram', label: 'Telegram' },
      { value: 'exit', label: 'Exit' },
    ],
  });

  if (mode=='exit' || isCancel(mode)) {
    console.log('Exiting...');
    return;
  }

  if(mode === 'cli'){
    await runCli();
  }else{
    console.log(chalk.dim('Telegram mode selected'))
  }

}