/**
 * 回显命令
 * 显示输入的文本
 */

import type { TextCommand } from './types.js';

const echoCommand: TextCommand = {
  name: 'echo',
  description: '显示输入的文本',
  aliases: ['print', 'p'],
  type: 'text',
  execute: async (args: string) => {
    if (!args.trim()) {
      return '';
    }

    // 支持 -n 选项（不换行）
    const noNewline = args.includes('-n');
    const text = noNewline ? args.replace('-n', '').trim() : args;

    return noNewline ? text : `\n${text}\n`;
  }
};

export default echoCommand;
