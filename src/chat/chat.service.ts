import readline from 'node:readline/promises';

import { Injectable } from '@nestjs/common';

@Injectable()
export class ChatService {
  constructor() {
    this.startCli();
  }

  startCli() {
    setTimeout(async () => {
      const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

      while (true) {
        const input = await rl.question('You: ');

        if (input === 'exit') break;

        // TODO: Output here
        console.log(`\nAssistant: ${input}\n`);
      }

      rl.close();

      setTimeout(() => {
        process.exit(0);
      }, 1000);

      console.log('\nExiting...');
    }, 4000);
  }
}
