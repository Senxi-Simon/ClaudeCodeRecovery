import type { TextCommand } from './types.js';

const clear: TextCommand = {
  name: 'clear',
  type: 'text',
  description: '清空终端屏幕',
  aliases: ['c', 'cls'],
  execute: (args) => {
    // 在终端中发送清除屏幕的命令
    process.stdout.write('\x1B[2J\x1B[3J\x1B[H');
    return '';
  }
};

export default clear;
