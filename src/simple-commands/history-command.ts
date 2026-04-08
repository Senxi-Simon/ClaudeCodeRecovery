/**
 * 历史记录命令
 * 显示最近使用过的命令历史
 */

import type { TextCommand } from './types.js';

// 模拟命令历史
const commandHistory: string[] = [
  'help',
  'version',
  'status',
  'session list',
  'task new 修复Bug',
  'agent info'
];

const historyCommand: TextCommand = {
  name: 'history',
  description: '显示命令历史记录',
  aliases: ['hist'],
  type: 'text',
  execute: async (args: string) => {
    const lines = args.trim();
    const limit = lines ? parseInt(lines, 10) : 10;
    const recent = commandHistory.slice(-limit);

    let output = '\n📜 命令历史记录\n';
    output += '═══════════════════════════\n';

    recent.forEach((cmd, index) => {
      const num = commandHistory.length - recent.length + index + 1;
      output += `  ${num}. ${cmd}\n`;
    });

    output += '═══════════════════════════\n';
    output += `共 ${recent.length} 条记录\n`;

    return output;
  }
};

export default historyCommand;
