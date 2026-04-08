/**
 * 退出命令
 * 退出当前程序
 */

import type { TextCommand } from './types.js';

const exitCommand: TextCommand = {
  name: 'exit',
  description: '退出程序',
  aliases: ['quit', 'q', 'bye'],
  type: 'text',
  execute: async (args: string) => {
    const force = args.trim().includes('--force') || args.trim().includes('-f');

    if (force) {
      console.log('\n👋 正在强制退出...\n');
      process.exit(0);
    } else {
      return '\n👋 使用 exit --force 确认退出\n';
    }
  }
};

export default exitCommand;
