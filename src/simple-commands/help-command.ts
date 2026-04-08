/**
 * 简化版help命令
 */

import type { TextCommand } from './types.js';
import { getVisibleCommands } from './commands.js';

const help: TextCommand = {
  name: 'help',
  description: '显示帮助信息和可用命令',
  type: 'text',
  aliases: ['h', '?'],
  execute: async (args) => {
    const commands = getVisibleCommands();
    let output = '可用命令:\n\n';

    commands.forEach(cmd => {
      let line = `  ${cmd.name}`;

      if (cmd.aliases && cmd.aliases.length > 0) {
        line += ` (${cmd.aliases.join(', ')})`;
      }

      line += '\n    ' + cmd.description;
      output += line + '\n';
    });

    output += '\n使用方法: /命令名 [参数]';

    return output;
  },
};

export default help;
